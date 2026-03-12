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

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    data,
    school,
    classId,
    studentId,
    studentName,
    user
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

    const getSubjects = async () => {
        try {
            const result = await Curriculum.subject.lists();
            if (result.success) {

                const subjectOptions =
                    result?.data?.map((subject) => ({
                        label: subject.subjectDesc,
                        value: {
                            code: subject.subjectCode,
                            description: subject.subjectDesc
                        }
                    })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        subject_name: {
                            ...prev.items.subject_name,
                            selectOptions: subjectOptions,
                        },
                    },
                }));
            }

        } catch (error) {
            console.error("Error fetching subjects:", error);
        }
    };

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null, school));
            setErrors({});
        } else {
            getSubjects();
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

            const selectedSubject = formData.items.subject_name?.value;

            const dataSubmit = {
                userId: studentId,
                classId: classId,
                subjectCode: selectedSubject?.code || "",
                subjectDescription: selectedSubject?.description || "",
                reportGroup: formData.items.report_group?.value || "",
                gradeGroup: formData.items.grade_group?.value || "",
                subjectGrade: formData.items.subject_grade?.value || "",
                subjectPredicate: formData.items.subject_predicate?.value || "",
                gradeDescription: formData.items.grade_description?.value || "",
                createdBy: user?.user_id || "SYSTEM",
            };

            if (isEdit) {
                dataSubmit.id = data?.id;
                dataSubmit.updatedBy = user?.user_id || "SYSTEM";
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Curriculum.reportCard.save(dataSubmit)
            else
                response = await Curriculum.reportCard.update(dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Berhasil menambahkan data Rapor`);
                } else {
                    showToast("success", `Data Rapor ${studentName} berhasil diperbarui`);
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
                                <DialogTitle className="text-default-900">Rapor {studentName}</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Rapor` : `Edit Data Rapor`}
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