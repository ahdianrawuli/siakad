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

import { showToast } from "@/components/customize/toast";
import Schools from "@api/schools";
import Curriculum from "@api/curriculum";

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    school,
    data,
    fetchData
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(data));
    useEffect(() => {
        if (data) {
            const transformed = CreateFormData(data)
            setFormData(transformed);
        }
    }, [data]);

    const getTeachers = async (id) => {
        try {
            setLoading(true)
            const response = await Schools.teacher.lists({ limit: 100, page: 1 });

            if (response.success) {
                const teacherOptions = response?.data?.item.map((teacher) => ({
                    label: `${teacher.full_name} (${teacher.nip})`,
                    value: teacher.id,         // hanya ID!
                    name: teacher.full_name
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
        setLoading(false)
    };

    const getSubjects = async () => {
        try {
            setLoading(true)
            const response = await Curriculum.subject.lists({ limit: 100, page: 1 });

            if (response.success) {
                const subjectOptions = response?.data.map((subject) => ({
                    label: subject.subjectDesc,
                    value: subject.subjectDesc
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        subjects: {
                            ...prev.items.subjects,
                            selectOptions: subjectOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data mata pelajaran");
            }
        } catch (error) {
            console.error("Error fetching subjects:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data mata pelajaran");
        }
        setLoading(false)
    };

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getTeachers();
            getSubjects();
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

            const selectedTeacher = formData.items.teacher_name.selectOptions
                .find(opt => opt.value === formData.items.teacher_name.value);

            const dataSubmit = {
                teacherDetails: {
                    schoolId: school?.id,
                    userId: selectedTeacher.value,
                    fullName: selectedTeacher.name,
                    grade: formData.items.grade.value,
                    subjects: formData.items.subjects.value,
                }
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Curriculum.subjTeacher.save(dataSubmit)
            else
                response = await Curriculum.subjTeacher.update(dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Guru Mata Pelajaran berhasil ditambahkan`);
                } else {
                    showToast("success", `Guru Mata Pelajaran ${data} berhasil diperbarui`);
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
                    <DialogContent hiddenCloseIcon size="6xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Tambah Guru</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    Masukkan informasi Guru pada form di bawah ini.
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