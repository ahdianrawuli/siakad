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
import CreateFormData from "./form-data";

import Payments from "@/app/api/payment";
import { showToast } from "@/components/customize/toast";

export default function InputModal({
    isOpen,
    onClose,
    data
}) {
    const [isSubmitting, setIsSubmitting] = useState(false); // Wajib Ada
    const [errors, setErrors] = useState({}); // Wajib Ada
    const inputRefs = useRef({}); // Wajib Ada
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(data)); // Wajib Ada
    useEffect(() => { 
        if (data) {
            const transformed = CreateFormData(data)
            setFormData(transformed);
        }
    }, [data]);

    useEffect(() => {
        if (!isOpen) {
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
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            setLoading(true)

            const data = {
                invoice_id: formData?.items?.invoice_id.value,
                payment_date: new Date(formData?.items?.payment_date.value).toISOString(),
                payment_proof: formData?.items?.payment_proof.value,
                payment_method: formData?.items?.payment_method.value.replace(" ", "_"),
                payment_info: {
                    bank_name: formData?.items?.bank_name.value,
                    account_bank_name: formData?.items?.account_bank_name.value,
                    account_bank_number: formData?.items?.account_bank_number.value,
                    nominal_transfer: Number(formData?.items?.nominal_transfer.value)
                }
            }

            const response = await Payments.invoice.pay(data)

            if (response.success) {
                showToast("success", 'Berhasil Melakukan Konfirmasi Pembayaran', 1500);
                setTimeout(() => {
                    window.location.reload();
                }, 1500)
            } else {
                showToast("error", 'Gagal Melakukan Konfirmasi Pembayaran', 1500);
            }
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
                                <DialogTitle className="text-default-900">Konfirmasi Pembayaran</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    Masukkan informasi pembayaran pada form di bawah ini.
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