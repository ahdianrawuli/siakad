"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";

import {
    FormModal
} from "@/components/customize/form-modal"

import { useLoadingStore } from "@/store";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,

} from "@/components/ui/dialog";
import { X } from "lucide-react";
import FormElement from "@/components/customize/form-element";
import CreateFormData from "../form-data";

import Masters from "@api/masters";
import Customers from "@/app/api/customers";
import { showToast } from "@/components/customize/toast";

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    data
}) {
    const [isSubmitting, setIsSubmitting] = useState(false); // Wajib Ada
    const [errors, setErrors] = useState({}); // Wajib Ada
    const inputRefs = useRef({}); // Wajib Ada
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(data)); // Wajib Ada
    useEffect(() => { // Wajib Ada
        if (data) {

            let transformed = CreateFormData(data)

            transformed = {
                ...transformed,
                items: {
                    ...transformed.items,
                    user_code: {
                        ...transformed.items.user_code,
                        options: {
                            ...transformed.items.user_code.options,
                            readonly: true
                        }
                    },
                    user_name: {
                        ...transformed.items.user_name,
                        options: {
                            ...transformed.items.user_name.options,
                            readonly: true
                        }
                    }
                }
            };

            setFormData(transformed);
        }
    }, [data]);

    useEffect(() => {
        if (data) {
            const fetchLocationData = async () => {
                const listsKabupaten = await getKabupatens(data?.Provinsi?.id || 0);

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        kabupaten: {
                            ...prev.items.kabupaten,
                            selectOptions: listsKabupaten,
                        },
                    }
                }));

                const listsKecamatan = await getKecamatans(data?.Kabupaten?.id || 0);

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        kecamatan: {
                            ...prev.items.kecamatan,
                            selectOptions: listsKecamatan,
                        },
                    }
                }));
            };

            // fetchLocationData()
        }
    }, [data])

    const getKabupatens = async (provId) => {
        try {
            const response = await Masters.kabupatenByProvinsiID({
                prov_id: provId
            })

            let kabupatens = response.data.map((kabupaten) => ({
                label: kabupaten.name,
                value: kabupaten.id
            }));

            setFormData((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    kabupaten: {
                        ...prev.items.kabupaten,
                        ajax: {
                            target: 'kecamatan',
                            func: getKecamatans
                        }
                    },
                }
            }));

            return kabupatens
        } catch (error) {
            console.error(error)
        }
    }

    const getKecamatans = async (kabId) => {
        try {
            const response = await Masters.kecamatanByKabupatenID({
                kab_id: kabId
            })

            let kecamatans = response.data.map((kecamatan) => ({
                label: kecamatan.name,
                value: kecamatan.id
            }));

            return kecamatans
        } catch (error) {
            console.error(error)
        }
    }

    const getProvinsies = async () => {
        try {
            const response = await Masters.region.province.lists({
                page: 1,
                limit: 50
            })

            let provinsies = response.data.item.map((provinsi) => ({
                label: provinsi.name,
                value: provinsi.id
            }));

            // Dibutuhkan untuk memasukkan value lists select options dari API ke formData provinsi
            setFormData((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    provinsi: {
                        ...prev.items.provinsi,
                        selectOptions: provinsies,
                        ajax: {
                            target: 'kabupaten',
                            func: getKabupatens
                        }
                    },
                }
            }));
        } catch (error) {
            console.error(error)
        }
    }

    // Untuk Memberikan Select Options yang diambil dari API seperti Lists di Provinsi.
    // Hapus Jika tidak ada Select Options yang diambil dari API
    useEffect(() => {
        if (isOpen) {
            getProvinsies();
        }
    }, [isOpen]);

    // Untuk Mereset Select Options Lists Jika setelah Buka Modal untuk Edit, Lalu untuk Add New
    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        }
    }, [isOpen]);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            setErrors(validation.errors)
            if (!validation.isValid) {
                setLoading(true)
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Customers.save(formData)
            else
                response = await Customers.update(formData)

            if (response.status === true) {
                showToast("success", response.message);
            } else {
                showToast("error", response.message);
            }

            // setIsSubmitting(true);
            setTimeout(() => {
                window.location.reload();
            }, 500)
        } catch (error) {
            console.error(error);
        }
    }

    // WAJIB ADA
    // Sebagai Params Default untuk Form Data merender Form Element
    const isVarParams = {
        isSubmitting: isSubmitting,
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    return (
        <>
            {isOpen && (
                <Dialog open={open} onOpenChange={onClose}>
                    <DialogContent hiddenCloseIcon size="5xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Add New</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    Masukkan informasi santri pada form di bawah ini.
                                </DialogDescription>
                            </div>
                            <DialogClose asChild>
                                <div
                                    type="button"
                                    size="icon"
                                    className="w-7 h-7 bg-transparent hover:bg-transparent cursor-pointer"
                                >
                                    <X className="w-5 h-5 text-default-900" />
                                </div>
                            </DialogClose>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} className=""/>
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}
