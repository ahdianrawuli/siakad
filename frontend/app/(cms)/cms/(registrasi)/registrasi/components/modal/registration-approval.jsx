"use client";
import { useEffect, useState, useRef } from "react";
import { useLoadingStore } from "@/store";
import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import CreateFormData from "../form-data/registration-approval";
import {
    FormModal
} from "@/components/customize/form-modal"

import FormElement from "@/components/customize/form-element";

import Students from "@api/students";

import { showToast } from "@/components/customize/toast";

export default function RegistrationApproval({
    student,
    isDisable = false
}) {
    const [open, setOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(student));
    useEffect(() => { // Wajib Ada
        if (student) {
            const transformed = CreateFormData(student)
            setFormData(transformed);
        }
    }, [student]);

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

            const dataSubmit = {
                student_id: student?.id,
                status: "APPROVED",
                notes: formData.items.notes.value,
                decree: formData.items.decree.value,
            }

            const response = await Students.registration.approval(dataSubmit);

            if (response.success === true) {
                showToast("success", `Registrasi Santri berhasil Approve`);
            } else {
                showToast("error", `Registrasi Santri gagal Approve`);
            }

            setTimeout(() => {
                window.location.reload();
            }, 1500)
        } catch (error) {
            console.log("Error submitting form:", error);
        } 
    }

    const isVarParams = {
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }
    
    const TriggerButton = (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onClick={setOpen}
                        size="icon"
                        variant="outline"
                        color="info"
                        className="h-9 w-9 mr-2"
                        disabled={isDisable}
                    >
                        <Icon icon="tabler:certificate" className="h-6 w-6" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent color="info">
                    <p>Konfirmasi Kelulusan Calon Santri</p>
                    <TooltipArrow className="fill-info" />
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )

    return (
        <>
            {TriggerButton}
            <Dialog open={open} onOpenChange={() => setOpen(false)}>
                <DialogContent hiddenCloseIcon size="3xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">Approval</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                Approval Registrasi Santri
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} submitText="Approve" />
                    </form>
                </DialogContent>
            </Dialog >
        </>
    );
}