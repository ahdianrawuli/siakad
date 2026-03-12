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

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    data,
    fetchData
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [submitText, setSubmitText] = useState('Submit')
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(data));
    useEffect(() => {
        if (data) {
            setSubmitText('Ubah')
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

            let response = {}
            let successMessage = "Berhasil menambahkan Posisi Staff";
            if (!isEdit) {
                response = await Schools.staff.position.create({
                    position: formData?.items?.position?.value
                })
            } else {
                successMessage = "Berhasil merubah Posisi Staff";
                response = await Schools.staff.position.update(data?.id, {
                    position: formData?.items?.position?.value
                })
            }

            if (response.success === true) {
                showToast("success", successMessage, 1500);
            } else {
                showToast("error", response.message);
            }

            setTimeout(() => {
                fetchData();
                onClose();
                setLoading(false)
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
                    <DialogContent hiddenCloseIcon size="2xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Data Posisi Staf</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {isEdit ? "Edit Data Posisi Staf" : "Tambah Data Posisi Staf"}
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
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} submitText={submitText} />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}