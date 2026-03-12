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
import { Sanchez } from "next/font/google";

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

    const getViolations = async () => {
        try {
            const response = await Students.violation.master.lists({ limit: 100, page: 1 });

            if (response.success) {
                const violationOptions = response?.data?.item?.map((violation) => ({
                    label: violation.description,
                    value: violation.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        violation_name: {
                            ...prev.items.violation_name,
                            selectOptions: violationOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data pelanggaran");
            }
        } catch (error) {
            console.error("Error fetching teachers:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data pelanggaran");
        }
    };

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getStudents();
            getViolations();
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
                student_id: formData.items.student_name.value,
                violation_id: formData.items.violation_name.value,
                commited_at: formData.items.commited_at.value,
                sanction: formData.items.sanction.value,
                sanction_effective_date: formData.items.sanction_effective_date.value,
                sanction_end_date: formData.items.sanction_end_date.value,
            }

            setLoading(true)
            let response = {}
            if (!isEdit)
                response = await Students.violation.student.add(dataSubmit)
            else
                response = await Students.violation.student.update(data.id, dataSubmit)

            if (response.success === true) {
                if (!isEdit) {
                    showToast("success", `Data Pelanggaran Siswa berhasil ditambahkan`);
                } else {
                    showToast("success", `Data Pelanggaran ${data?.student?.name} berhasil diperbarui`);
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
                    <DialogContent hiddenCloseIcon size="5xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Pelanggaran Siswa</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit ? `Tambah Data Pelanggaran Siswa` : `Edit Data Pelanggaran Siswa ${data?.student?.name}`}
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
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} className="overflow-auto " />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}