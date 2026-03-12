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

import Curriculum from "@/app/api/curriculum";
import Students from "@api/students.js";

import { showToast } from "@/components/customize/toast";

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    data,
    school
}) {
    const [isSubmitting, setIsSubmitting] = useState(false); // Wajib Ada
    const [errors, setErrors] = useState({}); // Wajib Ada
    const inputRefs = useRef({}); // Wajib Ada
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(data, school)); // Wajib Ada
    useEffect(() => { // Wajib Ada
        if (data) {
            const transformed = CreateFormData(data, school)
            setFormData(transformed);
        }
    }, [data, school]);

    const getStudents = async () => {
        try {
            const response = await Students.lists({ limit: 100, page: 1 });

            if (response.success) {
                const studentOptions = response?.data?.item?.map((student) => ({
                    label: student.name,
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
            } else {
                showToast("error", "Gagal mengambil data siswa");
            }
        } catch (error) {
            console.error("Error fetching students:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data siswa");
        }
    };

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null, school));
            setErrors({});
        } else {
            getStudents();
        }
    }, [isOpen, school]);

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
                // class_name: formData.items.class_name?.value,
                // class_grade: Number(formData.items.class_grade?.value),
                // program_study: formData.items.program_study?.value,
                // academic_year: formData.items.academic_year?.value,
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Curriculum.reportCard.save(dataSubmit)
            else
                response = await Curriculum.reportCard.update(data.id, dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Rapor berhasil ditambahkan`);
                } else {
                    showToast("success", `Data Rapor ${data.class_name} berhasil diperbarui`);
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
                                <DialogTitle className="text-default-900">Rapor Siswa </DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Rapor` : `Edit Data Rapor ${data.class_name}`}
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