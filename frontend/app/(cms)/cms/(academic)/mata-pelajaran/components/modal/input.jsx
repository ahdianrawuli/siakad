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
import Schools from "@api/schools.js";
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

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null, school));
            setErrors({});
        }
    }, [isOpen, school]);

    const handleSubmit = async (e) => {
        setLoading(true)
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            setErrors(validation.errors)
            if (!validation.isValid) {
                // setLoading(true)
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            const dataSubmit = {
                teacherDetails: null,
                subjectDetails: {
                    subjectId: data?.id || "",
                    subjectCode: formData.items.subjectCode.value,
                    subjectDesc: formData.items.subjectDesc.value,
                    subjectCategory: formData.items.subjectCategory.value,
                    subjectData: {
                        digital: {
                            url: formData.items.subjectDataURL.value,
                            type: formData.items.subjectDataType.value,
                            duration: formData.items.subjectDataDuration.value,
                        },
                        textbooks: {
                            title: formData.items.subjectDataTextbooksTitle.value,
                            author: formData.items.subjectDataTextbooksAuthor.value,
                        },
                        sessionDuration: formData.items.subjectDataSessionDuration.value
                    }
                }
            };

            let response = {}
            if (!isEdit)
                response = await Curriculum.subject.save(dataSubmit)
            else
                response = await Curriculum.subject.update(dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Mata Pelajaran berhasil ditambahkan`);
                } else {
                    showToast("success", `Data Mata Pelajaran ${data.subjectDesc} berhasil diperbarui`);
                }
            } else {
                // setLoading(false)
                showToast("error", response?.message || "Terjadi kesalahan, silahkan coba lagi", 1500);
            }

            setIsSubmitting(true);
            setTimeout(() => {
                setLoading(false)
                window.location.reload();
            }, 1500)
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
                                <DialogTitle className="text-default-900">Mata Pelajaran</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Mata Pelajaran` : `Edit Data Mata Pelajaran ${data.subjectDesc}`}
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