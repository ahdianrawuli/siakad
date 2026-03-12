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
import CreateFormData from "../form-data/form-data";

import Students from "@/app/api/students";
import { showToast } from "@/components/customize/toast";
import { on } from "events";

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    data,
    school,
    fetchData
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
            setFormData(CreateFormData(null, school));
            setErrors({});
        } else {
            getStudents();
        }
    }, [isOpen, school]);

    const handleSubmit = async (e) => {
        setLoading(true)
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
                student_id: formData.items.student_name?.value,
                date: formData.items.date?.value,
                category: formData.items.category?.value,
                problem: formData.items.problem?.value,
            }

            let response = {}
            if (!isEdit)
                response = await Students.conseling.create(dataSubmit)
            else
                response = await Students.conseling.update(data.id, dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Berhasil menambahkan data konseling`);
                } else {
                    showToast("success", `Berhasil memperbarui data konseling`);
                }
            } else {
                showToast("error", response.message);
            }

            setIsSubmitting(true);
            setTimeout(() => {
                onClose();
                fetchData();
                setLoading(false)
            }, 2500)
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
                                <DialogTitle className="text-default-900">Konseling Siswa</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Konseling` : `Edit Data Konseling ${data.class_name}`}
                                </DialogDescription>
                            </div>
                            <DialogClose asChild>
                                <div
                                    type="button"
                                    size="icon"
                                    className="w-7 h-7 bg-transparent hover:bg-transparent cursor-pointer"
                                    onClick={() => setOpenConselingApproval(false)}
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