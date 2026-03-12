"use client";
import React, { useEffect, useState, useRef } from "react";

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

import Schools from "@api/schools.js";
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
            const transformed = CreateFormData(data)
            setFormData(transformed);
        }
    }, [data]);

    const getTeachers = async () => {
        try {
            const response = await Schools.teacher.lists({ limit: 100, page: 1 });

            if (response.success) {
                const teacherOptions = response?.data?.item?.map((teachers) => ({
                    label: teachers.full_name,
                    value: teachers.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        dormitory_teacher: {
                            ...prev.items.dormitory_teacher,
                            selectOptions: teacherOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data guru");
            }
        } catch (error) {
            console.error("Error fetching teachers:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data guru");
        }
    };

    const getDormitoryUnit = async () => {
        try {
            const response = await Schools.dormitory.unit.lists({ limit: 100, page: 1 });

            if (response.success) {
                const dormUnitOptions = response?.data?.item?.map((dormitory_unit) => ({
                    label: dormitory_unit.name,
                    value: dormitory_unit.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        dormitory_unit: {
                            ...prev.items.dormitory_unit,
                            selectOptions: dormUnitOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data unit asrama");
            }
        } catch (error) {
            console.error("Error fetching dormitory unit:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data unit asrama");
        }
    };

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getTeachers();
            getDormitoryUnit();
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

            const dataSubmit = {
                name: formData.items.dormitory_name.value,
                unit_id: formData.items.dormitory_unit.value,
                teacher_id: formData.items.dormitory_teacher.value,
                rooms: []
            };

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Schools.dormitory.create(dataSubmit)
            else
                response = await Schools.dormitory.update(data.id, dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Asrama berhasil ditambahkan`);
                } else {
                    showToast("success", `Data Asrama ${data.name} berhasil diperbarui`);
                }
            } else {
                showToast("error", response.message);
            }

            setIsSubmitting(true);
            setTimeout(() => {
                window.location.reload();
            }, 500)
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

    return (
        <>
            {isOpen && (
                <Dialog open={open} onOpenChange={onClose}>
                    <DialogContent hiddenCloseIcon size="3xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Asrama</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Asrama` : `Edit Data Asrama ${data.name}`}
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
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} className="overflow-visible" />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}