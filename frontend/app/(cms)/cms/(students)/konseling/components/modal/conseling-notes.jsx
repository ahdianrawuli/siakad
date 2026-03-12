import React, { useState, useRef } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,

} from "@/components/ui/dialog";

import { showToast } from "@/components/customize/toast";

import { X } from "lucide-react";
import { FormModal } from "@/components/customize/form-modal"
import CreateFormData from "../form-data/notes-conseling";
import FormElement from "@/components/customize/form-element";
import Students from "@api/students";

import { useLoadingStore } from "@/store";
import { userAuthStore } from "@/store/auth.store";

export default function NotesConseling({
    open,
    setOpenConselingNotes,
    data,
    fetchData
}) {
    const { user } = userAuthStore();
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const [formData, setFormData] = useState(() => CreateFormData());
    const { setLoading } = useLoadingStore();

    const handleSubmit = async (e) => {
        setLoading(true);
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            setErrors(validation.errors)
            if (!validation.isValid) {
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            const dataSubmit = {
                conselor_id: user?.user_id,
                notes: formData.items.notes.value,
                action_plan: formData.items.action_plan.value,
            };

            const response = await Students.conseling.result(data?.id, dataSubmit)

            if (response.success) {
                showToast("success", "Catatan konseling berhasil disimpan.");
                fetchData();
                setOpenConselingNotes(false);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            } else {
                showToast("error", response.message || "Gagal menyimpan catatan konseling.");
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }

        } catch (error) {
            showToast("error", error.message || "Terjadi kesalahan");
        }
    };

    const isVarParams = {
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    return (
        <>
            <Dialog open={open} onOpenChange={(open) => setOpenConselingNotes(open)} >
                <DialogContent hiddenCloseIcon size="3xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div>
                            <DialogTitle className="text-default-900">Catatan Konseling</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                Silakan isi catatan konseling di bawah ini.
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
                        <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} submitText="Submit" />
                    </form>
                </DialogContent>
            </Dialog >
        </>
    )
}