"use client";
import React, { useState, useRef } from "react";
import { formatDate, cn } from "@/lib/utils"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/customize/toast";
import ConfirmationDialog from "@/components/confirmation-dialog"

import { FormModal } from "@/components/customize/form-modal"
import CreateFormData from "../form-data/reject-conseling";
import FormElement from "@/components/customize/form-element";
import Students from "@api/students";

import { useLoadingStore } from "@/store";

export default function ConselingApprovalModal({
    open,
    setOpenConselingApproval,
    data,
    fetchData
}) {
    const [openVerificationDialog, setOpenVerificationDialog] = useState(false)
    const [openRejectModal, setOpenRejectModal] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData());

    const handleApproval = async () => {
        setLoading(true)
        try {
            const dataSubmit = {
                status: "APPROVE",
                reason: null
            }

            const response = await Students.conseling.approval(data?.id, dataSubmit)

            if (response.success) {
                setOpenVerificationDialog(false)
                fetchData();
                setOpenConselingApproval(false);
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
            } else {
                showToast("error", `Konseling Santri gagal di-Approve`, 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }
        } catch (error) {
            console.error("Error submitting form:", error);
        }
    }

    const handleReject = async (e) => {
        setLoading(true)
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
                status: "REJECT",
                reason: formData.items.conseling_reject_reason.value
            }

            const response = await Students.conseling.approval(data?.id, dataSubmit)

            if (response.success) {
                setOpenRejectModal(false)
                setOpenConselingApproval(false)
                fetchData();
                showToast("success", `Konseling Santri berhasil di-Reject`, 2000);
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
            } else {
                showToast("error", `Konseling Santri gagal di-Reject`, 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }
        } catch (error) {
            console.error("Error submitting form:", error);
        }
    }

    const isVarParams = {
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    const InfoItem = ({ label, value, multiline = false }) => (
        <div>
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p
                className={cn(
                    "text-sm font-semibold text-gray-900",
                    multiline && "mt-1 whitespace-pre-line"
                )}
            >
                {value || "-"}
            </p>
        </div>
    )


    return (
        <>
            <Dialog open={open} className="z-[8881]">
                <DialogContent hiddenCloseIcon size="2xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">Approval</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                Approval Konseling Santri
                            </DialogDescription>
                        </div>
                    </DialogHeader>

                    <div className="space-y-6 p-6 pt-0">
                        <section>
                            <h3 className="mb-3 text-sm font-semibold text-gray-700">
                                Identitas Santri
                            </h3>

                            <div className="grid grid-cols-2 gap-4">
                                <InfoItem label="Nama Santri" value={data?.student?.name} />
                                <InfoItem label="NIK" value={data?.student?.nik} />
                            </div>
                        </section>

                        <section className="py-3 px-4 border rounded-md bg-gray-50">
                            <h3 className="mb-3 text-sm font-semibold text-gray-700">
                                Detail Konseling
                            </h3>

                            <div className="grid grid-cols-2 gap-4">
                                <InfoItem
                                    label="Tanggal Konseling"
                                    value={formatDate(data?.date)}
                                />
                                <InfoItem
                                    label="Kategori Konseling"
                                    value={data?.category}
                                />

                                <div className="col-span-2 border-t pt-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Permasalahan</p>
                                        <p className="mt-1 text-sm text-gray-900 whitespace-pre-line">
                                            {data?.problem || "-"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {data?.status === 'REJECTED' && (
                            <div className="col-span-12 bg-red-400/50 font-semibold py-3 px-4 border rounded-md border-red-200 mb-4 text-sm">
                                <div className="flex flex-row py-2">
                                    <span className="flex-items w-28 font-bold">Status </span>
                                    <span className="w-2">:</span>
                                    <span>{data?.status}</span>
                                </div>
                                <div className="flex flex-row py-2">
                                    <span className="flex-items w-28 font-bold">Alasan </span>
                                    <span className="w-2">:</span>
                                    <div className="whitespace-pre-line">
                                        {data?.reject_reason}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end gap-4 border-t-2 p-4">
                        <DialogClose asChild>
                            <Button
                                color="destructive"
                                className="min-w-[136px]"
                                onClick={() => setOpenConselingApproval(false)}
                            >
                                Close
                            </Button>
                        </DialogClose>
                        <Button
                            color="warning"
                            className="min-w-[136px]"
                            disabled={data?.status !== 'REQUESTED'}
                            onClick={() => setOpenRejectModal(true)}
                        >
                            {data?.status === 'SCHEDULED' ? "Scheduled" : (data?.status === 'REJECTED' ? "Rejected" : "Reject")}
                        </Button>
                        <Button
                            color="primary"
                            className="min-w-[136px]"
                            disabled={data?.status !== 'REQUESTED'}
                            onClick={() => setOpenVerificationDialog(true)}
                        >
                            {data?.status === 'SCHEDULED' ? "Scheduled" : (data?.status === 'REJECTED' ? "Rejected" : "Approve")}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog >

            <ConfirmationDialog
                open={openVerificationDialog}
                onConfirm={() => handleApproval('APPROVE')}
                onClose={() => setOpenVerificationDialog(false)}
                description="Apakah kamu yakin menyetujui konseling santri ini? Tindakan tidak dapat dikembalikan!"
                toastMessage="Sukses menyetujui konseling santri"
                buttonText="Approve"
            />

            <Dialog open={openRejectModal} onOpenChange={() => setOpenRejectModal(false)}>
                <DialogContent hiddenCloseIcon size="3xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8884]" overlayClass="z-[8884]">
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">Reject Konseling </DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                Reject Konseling Santri
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    <form onSubmit={handleReject} className="space-y-5">
                        <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} submitText="Reject" />
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}