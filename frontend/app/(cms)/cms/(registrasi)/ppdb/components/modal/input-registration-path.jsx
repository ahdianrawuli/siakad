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
import { Icon } from "@iconify/react";
import FormElement from "@/components/customize/form-element";
import CreateFormRegistrationPathData from "../form-data-registration-path";

export default function InputRegistrationPathModal({
    isOpen,
    isEdit,
    onCloseModal,
    data,
    schoolDetail,
    Schools,
    onSubmit,
    showToast,
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormRegistrationPathData(data));
    useEffect(() => {
        if (data) {
            const transformed = CreateFormRegistrationPathData(data)
            setFormData(transformed);
        }
    }, [data]);

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormRegistrationPathData(null));
            setErrors({});
        }
    }, [isOpen]);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            setErrors(validation.errors)
            if (!validation.isValid) {
                setLoading(true)
                showToast("error", "Masih ada kolom yang wajib diisi", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            const dataSubmit = {
                school_id: schoolDetail?.id,
                name: formData.items.name?.value,
                code: formData.items.code?.value,
            }

            setLoading(true)
            let response = {}
            let respMessage = "Berhasil menambahkan Jalur Pendaftaran";
            if (!isEdit) {
                response = await Schools.registration.path.create(dataSubmit)
            } else {
                respMessage = 'Berhasil merubah data Jalur Pendaftaran';
                response = await Schools.registration.path.update(data.id, dataSubmit)
            }

            if (response.success === true) {
                showToast("success", respMessage, 1500);
            } else {
                showToast("error", response.message, 1500);
            }

            setIsSubmitting(true);
            setTimeout(async () => {
                onCloseModal()
                await onSubmit()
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
                <Dialog open={open} onOpenChange={onCloseModal}>
                    <DialogContent hiddenCloseIcon size="xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Tambah Jalur Pendaftaran</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    Masukkan Data Jalur Pendaftaran pada form di bawah ini.
                                </DialogDescription>
                            </div>
                            <DialogClose asChild>
                                <div
                                    type="button"
                                    size="icon"
                                    className="w-7 h-7 bg-transparent hover:bg-transparent cursor-pointer"
                                >
                                    <Icon icon="stash:times-solid" className="w-7 h-7 text-default-900" />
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