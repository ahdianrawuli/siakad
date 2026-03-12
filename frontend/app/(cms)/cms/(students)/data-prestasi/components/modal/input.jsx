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

import Students from "@api/students.js";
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

    const getStudents = async () => {
        try {
            const response = await Students.lists({ limit: 100, page: 1, status: "ACTIVE" });

            if (response.success) {

                const studentOptions = response?.data?.item.map((student) => ({
                    label: `${student.name} (${student.nisn})`,
                    value: student.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        student_name: {
                            ...prev.items.student_name,
                            selectOptions: studentOptions
                        }
                    }
                }));
            }
        } catch (error) {
            console.error("Failed to fetch students:", error);
        }
    }

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getStudents();
        }
    }, [isOpen]);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            setErrors(validation.errors)
            if (!validation.isValid) {
                setLoading(true)
                showToast("error", "Terjadi kesalahan, silahkan periksa kembali data Anda", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            const dataSubmit = {
                student_id: formData.items.student_name?.value,
                title: formData.items.title?.value,
                date: formData.items.date?.value,
                category: formData.items.category?.value,
                field: formData.items.field?.value,
                level: formData.items.level?.value,
                rank: formData.items.rank?.value,
                organizer: formData.items.organizer?.value,
                description: formData.items.description?.value,
                evidence: formData.items.evidence?.value,
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Students.achievements.create(dataSubmit)
            else
                response = await Students.achievements.update(data.id, dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Prestasi Siswa berhasil ditambahkan`);
                } else {
                    showToast("success", `Data Prestasi ${data.student.name} berhasil diperbarui`);
                }
            } else {
                showToast("error", response.message || "Terjadi kesalahan, silahkan coba lagi");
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
                                <DialogTitle className="text-default-900">Prestasi Siswa</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Prestasi` : `Edit Data Prestasi ${data.description}`}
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
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}