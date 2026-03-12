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
import { showToast } from "@/components/customize/toast";
import { flatten } from "@unovis/ts";
// import { cu } from "@fullcalendar/core/internal-common";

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

    const [formData, setFormData] = useState(() => CreateFormData(data)); // Wajib Ada
    useEffect(() => { // Wajib Ada
        if (data) {
            const transformed = CreateFormData(data)
            setFormData(transformed);
        }
    }, [data]);

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        }
    }, [isOpen]);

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

            const curriculumConfig = {
                start: formData.items.configStart?.value || "",
                end: formData.items.configEnd?.value || "",
                totalClass: Number(formData.items.totalClass?.value) || 0,
                isSeparateGender: formData.items.isSeparateGender?.value,
                // subjects: subjectsParsed
            };

            const dataSubmit = {
                curriculumId: isEdit ? data.curriculumId : undefined,
                schoolId: school?.id,
                curriculumCode: formData.items.curriculumCode?.value || "",
                curriculumDesc: formData.items.curriculumDesc?.value || "",
                grade: formData.items.grade?.value || null,
                academicYear: formData.items.academicYear?.value || "",
                curriculumConfig: curriculumConfig,
                flagActive: true,
            }

            let response = {}
            if (!isEdit)
                response = await Curriculum.save(dataSubmit)
            else
                response = await Curriculum.update(dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Kurikulum berhasil ditambahkan`);
                } else {
                    showToast("success", `Data ${data.curriculumDesc} berhasil diperbarui`);
                }
            } else {
                showToast("error", response.message);
            }

            setIsSubmitting(true);
            setTimeout(() => {
                setLoading(false)
                window.location.reload();
            }, 2000)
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
                                <DialogTitle className="text-default-900">Kurikulum</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Kurikulum` : `Edit Data ${data.curriculumDesc}`}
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