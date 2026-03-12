"use client";
import React, { useEffect, useState, useRef } from "react";

import {
    FormModal
} from "@/components/customize/form-modal"

import { Button } from "@/components/ui/button";

import { useLoadingStore } from "@/store";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,

} from "@/components/ui/dialog";
import { Icon } from "@iconify/react";
import FormElement from "@/components/customize/form-element";
import CreateFormData from "../form-data";

import { showToast } from "@/components/customize/toast";

import Schools from "@api/schools"
import Students from "@api/students"
import Masters from "@api/masters"

export default function InputModal({
    isOpen,
    isEdit,
    onCloseModal,
    data,
    onSubmit,
    numberOfPeriods
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();
    const [academicYearOptions, setAcademicYearOptions] = useState([]);
    const [periodCount, setPeriodCount] = useState(numberOfPeriods);


    const [formData, setFormData] = useState(() => CreateFormData(numberOfPeriods, data));

    const getAcademicYear = async () => {
        try {
            const response = await Masters.config.lists({ code: "PPDB_ACADEMIC_YEAR" });

            if (response.success) {
                const academicOptions = response?.data?.map((year) => ({
                    label: year.value,
                    value: year.value
                })) || [];

                setAcademicYearOptions(academicOptions);

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        academic_year: {
                            ...prev.items.academic_year,
                            selectOptions: academicOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data tahun akademik ");
            }
        } catch (error) {
            console.error("Error fetching teachers:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data guru");
        }
    };

    useEffect(() => {
        console.log('DATA : ', data)
        if (data) {
            const transformed = CreateFormData(numberOfPeriods, data)
            setFormData(transformed);
        }
    }, [data, numberOfPeriods]);

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(0, null));
            setErrors({});
        } else {
            getAcademicYear();
        }
    }, [isOpen]);

    const addNewPeriod = async () => {
        setLoading(true);

        const nextPeriod = numberOfPeriods + 1;
        const transformed = CreateFormData(nextPeriod, data);

        setFormData({
            ...transformed,
            items: {
                ...transformed.items,
                academic_year: {
                    ...transformed.items.academic_year,
                    selectOptions: academicYearOptions
                }
            }
        });

        setTimeout(() => {
            setLoading(false);
        }, 500);
    };


    const removeGrouping = async () => {
        const totalRegistrationResp = await Students.registration.total.by_ppdb({
            ppdb_id: formData?.items?.ppdb_id?.value
        })
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            console.log(formData.items)
            setErrors(validation.errors)
            if (!validation.isValid) {
                setLoading(true)
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            const dataSubmit = {
                school_id: formData.items?.school_id.value,
                academic_year: formData.items.academic_year?.value || null,
                periods: []
            };

            const periods = Object.keys(formData.items)
                .filter((key) => key.startsWith("period_"))
                .reduce((acc, key) => {
                    const match = key.match(/period_(\d+)_(.+)/);
                    if (match) {
                        const roundIndex = parseInt(match[1], 10);
                        const field = match[2];

                        if (!acc[roundIndex]) acc[roundIndex] = {};
                        acc[roundIndex][field] = formData.items[key].value;
                    }
                    return acc;
                }, {});

            Object.keys(periods)
                .sort((a, b) => a - b) // urutkan 1, 2, 3
                .forEach((roundKey) => {
                    const r = periods[roundKey];
                    dataSubmit.periods.push({
                        id: r.id,
                        name: r.name,
                        start_period: r.start_period,
                        end_period: r.end_period,
                        price: Number(r.price),
                        admission_test: {
                            date: r.admission_test_date,
                            time: r.admission_test_time,
                            mode: r.admission_test_mode,
                            location: r.admission_test_location
                        }
                    });
                });

            console.log('DATA SUBMIT : ', dataSubmit)
            setLoading(true)
            let response = {}
            if (!isEdit) {
                response = await Schools.ppdb.create(dataSubmit)
            } else {
                response = await Schools.ppdb.update(formData?.items?.ppdb_id?.value || "", dataSubmit)
            }

            if (response.success === true) {
                showToast("success", `Berhasil ${!isEdit ? 'Menambahkan' : 'Mengubah'} PPDB`, 1500);
                setIsSubmitting(true);
                setTimeout(async () => {
                    onCloseModal()
                    await onSubmit()
                    setLoading(false)
                }, 500)
            } else {
                showToast("error", response.message, 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
            }
        } catch (error) {
            console.error(error);
        }
    }

    const isVarParams = {
        isSubmitting: isSubmitting,
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    const func = {
        removeGrouping: removeGrouping,
    }

    return (
        <>
            {isOpen && (
                <Dialog open={open} onOpenChange={onCloseModal}>
                    <DialogContent
                        hiddenCloseIcon
                        size="6xl"
                        onOpenAutoFocus={(e) => {
                            e.preventDefault();
                            e.currentTarget.focus();
                        }}
                        onInteractOutside={(e) => e.preventDefault()}
                        className="z-[8881]"
                    >
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">PPDB</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    Masukkan informasi PPDB pada form di bawah ini.
                                </DialogDescription>
                            </div>
                            <DialogClose asChild>
                                <div
                                    type="button"
                                    size="icon"
                                    className="w-7 h-7 bg-transparent hover:bg-transparent cursor-pointer"
                                >
                                    <Icon icon="stash:times-solid" className="w-7 h-7 text-default-900" />
                                </div>
                            </DialogClose>
                        </DialogHeader>

                        <div className="flex pe-5">
                            <Button
                                className="ml-auto border-warning/50 text-default-600 h-7 text-[11px] font-normal px-2"
                                variant="outline"
                                color="warning"
                                onClick={addNewPeriod}
                            >
                                <Icon icon="heroicons:plus" className="w-3.5 h-3.5 ltr:mr-0.5 rtl:ml-0.5"
                                />
                                Tambah Periode
                            </Button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} className="pt-0" func={func} />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}