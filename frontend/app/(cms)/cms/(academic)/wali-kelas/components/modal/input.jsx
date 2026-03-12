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

import Classes from "@api/classes";
import Schools from "@api/schools";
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

    const getClasses = async () => {
        try {
            const response = await Classes.listsClass({ limit: 100, page: 1 });

            if (response.success) {

                const classOptions = response?.data?.item.map((classes) => ({
                    label: classes.class_name,
                    value: classes.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        class_name: {
                            ...prev.items.class_name,
                            selectOptions: classOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data kelas atau wali kelas");
            }
        } catch (error) {
            console.error("Error fetching classes:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data kelas");
        }
    };

    const getTeachers = async () => {
        try {
            const response = await Schools.teacher.lists({ limit: 100, page: 1 });

            if (response.success) {
                const teacherOptions = response?.data?.item.map((teacher) => ({
                    label: teacher.full_name,
                    value: teacher.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        teacher_name: {
                            ...prev.items.teacher_name,
                            selectOptions: teacherOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data guru atau wali kelas");
            }
        } catch (error) {
            console.error("Error fetching teachers:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data guru");
        }
    };


    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getClasses();
            getTeachers();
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
                class_id: formData.items.class_name?.value,
                teacher_id: formData.items.teacher_name?.value
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Classes.addHomeroomTeacher(dataSubmit)
            else
                response = await Classes.updateClass(data.id, dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Wali Kelas berhasil ditambahkan`);
                } else {
                    showToast("success", `Data Wali Kelas ${data?.class?.class_name} berhasil diperbarui`);
                }
                setTimeout(() => {
                    setLoading(false)
                    onClose()
                }, 1500)

            } else {
                showToast("error", response.message);
                setLoading(false)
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
                    <DialogContent hiddenCloseIcon size="5xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Wali Kelas</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Wali Kelas` : `Edit Data Wali Kelas ${data?.class?.class_name}`}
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