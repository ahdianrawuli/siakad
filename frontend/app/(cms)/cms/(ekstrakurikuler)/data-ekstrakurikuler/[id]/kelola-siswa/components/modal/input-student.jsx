"use client";
import React, { useEffect, useState, useRef } from "react";

import { FormModal } from "@/components/customize/form-modal";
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
import { showToast } from "@/components/customize/toast";

import Students from "@api/students";
import Schools from "@api/schools";
import CreateFormData from "../form-data";

export default function InputStudentModal({
    isOpen,
    isEdit,
    onClose,
    data,
    extracurricularId,
    extracurricular
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    // === State untuk form ===
    const [formData, setFormData] = useState(() => CreateFormData(data, extracurricularId));

    useEffect(() => {
        if (data) {
            const transformed = CreateFormData(data, extracurricularId);
            setFormData(transformed);
        }
    }, [data, extracurricularId]);

    const getStudents = async () => {
        try {
            const response = await Students.lists({
                limit: 100,
                page: 1,
                status: "ACTIVE",
            });

            if (response.success) {
                const studentOptions =
                    response?.data?.item?.map((student) => ({
                        label: student.name,
                        value: student.id,
                    })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        student_id: {
                            ...prev.items.student_id,
                            selectOptions: studentOptions,
                        },
                    },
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
            setFormData(CreateFormData(null, extracurricularId));
            setErrors({});
        } else {
            getStudents();
        }
    }, [isOpen, extracurricularId]);

    // === Submit handler ===
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);
            setErrors(validation.errors);

            if (!validation.isValid) {
                setLoading(true);
                showToast("error", "Form tidak valid. Harap periksa kembali.", 1500);
                setTimeout(() => setLoading(false), 1500);
                return;
            }

            const dataSubmit = {
                student_id: [formData.items.student_id?.value],
                extracurricular_id: String(extracurricularId),
            };

            setLoading(true);
            let response = {};

            if (!isEdit)
                response = await Schools.extracurricular.student.add(dataSubmit);
            // else
            // response = await Schools.extracurricular.student.update(data.id, dataSubmit);

            if (response.success === true) {
                showToast("success", !isEdit ? `Siswa berhasil ditambahkan ke Ekstrakurikuler ${extracurricular?.name}` : "Data siswa berhasil diperbarui");
                setIsSubmitting(true);
                setTimeout(() => {
                    window.location.reload();
                }, 500);
            } else {
                showToast("error", response.message || "Terjadi kesalahan saat menyimpan data");
            }
        } catch (error) {
            console.error(error);
            showToast("error", "Terjadi kesalahan pada server");
        } finally {
            setLoading(false);
        }
    };

    const isVarParams = {
        isSubmitting,
        errors,
        setErrors,
        setFormData,
    };

    return (
        <>
            {isOpen && (
                <Dialog open={isOpen} onOpenChange={onClose}>
                    <DialogContent
                        hiddenCloseIcon
                        size="3xl"
                        onInteractOutside={(e) => e.preventDefault()}
                        className="z-[8881]"
                    >
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">
                                    Tambah Siswa
                                </DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {!isEdit
                                        ? `Tambah siswa ke Ekskul ${extracurricular?.name}`
                                        : `Edit data siswa`}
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
                            <FormModal
                                formData={formData}
                                isVarParams={isVarParams}
                                closeButton={true}
                                className="overflow-visible"
                            />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    );
}
