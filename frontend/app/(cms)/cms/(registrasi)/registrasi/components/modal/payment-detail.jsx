"use client";
import React, { useState, useEffect } from "react";

import { useLoadingStore } from "@/store";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { formatDate } from "@/lib/utils"

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/customize/toast";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import DialogConfirm from "@/components/customize/modal/dialog-confirm"

import enums from "@/lib/constant/enum"
import badges from "@/lib/constant/badges";

import Payments from "@api/payment";
import Students from "@api/students"

export default function ViewPaymentDetail({ title, description, isDisable = false, data, onOpen }) {
    const [open, setOpen] = useState(false);
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState();
    const [isVisible, setIsVisible] = useState(false);
    const [isValidationOpen, setIsValidationOpen] = useState(false)
    const { setLoading } = useLoadingStore();
    const [virtualAccount, setVirtualAccount] = useState({})
    const [statusVirtualAccount, setStatusVirtualAccount] = useState("WAITING_PAYMENT")
    const [isVaLoading, setIsVaLoading] = useState(true)

    const openModalView = () => {
        if (onOpen) onOpen();
        setOpen(true);
    };

    const getInquiry = async (registration) => {
        // setLoading(true);
        try {
            const trx_id = registration?.invoice?.virtual_account?.[0]?.trx_id || "";

            if (registration?.invoice && trx_id) {
                const inquiry = await Payments.virtual_account.inquiry({
                    trx_id: trx_id
                });

                if (inquiry?.success) {
                    console.log("inquiry data:", inquiry?.data);
                    if (inquiry?.data?.datetime_payment && inquiry?.data?.payment_ntb) {
                        setStatusVirtualAccount("PAID");
                    }

                    setVirtualAccount(inquiry?.data);
                    setIsVaLoading(false);
                } else {
                    showToast("error", inquiry.message);
                }
            } else {
                showToast("error", "Data invoice atau trx_id tidak ditemukan");
                setIsVaLoading(false)
                setStatusVirtualAccount("UNKNOWN")
            }
        } catch (err) {
            console.error(err);
            showToast("error", "Gagal mengambil data inquiry", 1500);
            setTimeout(() => {
                window.location.reload();
            }, 1500)
        } finally {
            // setLoading(false);
        }
    };

    useEffect(() => {
        if (open && data) {
            setTimeout(() => {
                getInquiry(data);
            }, 0);
        }
    }, [open, data]);

    useEffect(() => {
        if (isImageOpen) {
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setTimeout(() => setIsVisible(false), 50);
        }
    }, [isImageOpen]);

    const openImage = (image) => {
        setSelectedImage(image);
        setIsImageOpen(true);
    };

    const closeModal = () => {
        setTimeout(() => {
            setIsVisible(false);
        }, 50);
        setSelectedImage('')
        setIsImageOpen(false)
    };

    const handleValidasi = async () => {
        setLoading(true)
        try {
            const response = await Payments.invoice.validate(data.invoice.id)

            if (response?.success) {
                const responseUpdateStatus = await Students.registration.update.status(data?.id, {
                    register_status: "STUDENT_VALIDATION"
                })

                if (responseUpdateStatus?.success) {
                    showToast("success", "Berhasil Validasi Pembayaran.", 1500);
                    setTimeout(() => {
                        window.location.reload();
                    }, 2000);
                } else {
                    showToast("error", responseUpdateStatus?.message, 1500);
                }
            }
        } catch (err) {
            console.error(err)
        }
    }

    const TriggerButton = (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onClick={openModalView}
                        size="icon"
                        variant="outline"
                        color="primary"
                        className="h-9 w-9 mr-2"
                        disabled={isDisable}
                    >
                        <Icon icon="mdi:payment-clock" className="h-6 w-6" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent color="primary">
                    <p>Validasi Pembayaran</p>
                    <TooltipArrow className="fill-primary" />
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )

    return (
        <>
            {TriggerButton}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent size="3xl" hiddenCloseIcon={true} onInteractOutside={(e) => e.preventDefault()}>
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">{title}</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                {description}
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    <div className="h-[300px] sm:h-[450px] max-h-[60vh] overflow-y-auto py-2 px-5">
                        <div className="grid grid-cols-12 gap-3 py-2">
                            <div className="col-span-12">
                                <div className="flex flex-row py-2">
                                    <label className="w-40">Nama Santri</label>
                                    <label className="font-semibold">: {data?.name || `-`} BIN {data?.guardians.find(g => g.relationship === "FATHER")?.parent?.name || ``}</label>
                                </div>
                                <div className="flex flex-row py-2">
                                    <label className="w-40">NISN</label>
                                    <label className="font-semibold">: {data?.nisn}</label>
                                </div>
                            </div>
                            <div className="col-span-6">
                                <label className="block font-bold uppercase text-lg mt-5">Data Invoice</label>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Invoice ID</label>
                                    <label className="font-semibold">: {data?.invoice?.invoice_number || '-'}</label>
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Status Invoice</label>
                                    <label className="font-semibold">:
                                        <Badge
                                            variant="outline"
                                            color={
                                                badges.status.payment[data?.invoice?.status]
                                            }
                                            className="py-1 ms-2"
                                        >
                                            {data?.invoice?.status ? enums.status.payment[data?.invoice?.status] : '-'}
                                        </Badge>
                                    </label>
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Tanggal di Buat</label>
                                    <label className="font-semibold">: {formatDate(data?.invoice?.created_at)}</label>
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Tanggal Jatuh Tempo</label>
                                    <label className="font-semibold">: {formatDate(data?.invoice?.due_date)}</label>
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Metode Pembayaran</label>
                                    <label className="font-semibold">: {data?.invoice?.payment_proof?.payment_method.replace('_', ' ')}</label>
                                </div>
                            </div>
                            {/* {!virtualAccount ||
                                (typeof virtualAccount === "object" &&
                                    Object.keys(virtualAccount).length > 0) && ( */}
                            <div className="col-span-6">
                                <label className="block font-bold uppercase text-lg mt-5">Data Virtual Account</label>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Transaksi ID</label>:{" "}
                                    {isVaLoading ? <Skeleton className="h-6 w-40 ms-1" /> : <label className="font-semibold ms-1"> {virtualAccount?.trx_id || '-'}</label>}
                                    {/* <label className="font-semibold">: {virtualAccount?.trx_id || '-'}</label> */}
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Status Invoice</label>:
                                    {isVaLoading ? <Skeleton className="h-6 w-40 ms-1" /> : <label className="font-semibold ms-1">
                                        {statusVirtualAccount !== "UNKNOWN" ? (
                                            <Badge
                                                variant="outline"
                                                color={
                                                    badges.status.payment[statusVirtualAccount]
                                                }
                                                className="py-1 ms-2"
                                            >
                                                {enums.status.payment[statusVirtualAccount]}
                                            </Badge>
                                        ) : (
                                            <label className="font-semibold ms-1">-</label>
                                        )}
                                    </label>
                                    }
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Tanggal di Buat</label>: {" "}
                                    {isVaLoading ? <Skeleton className="h-6 w-40 ms-1" /> : <label className="font-semibold ms-1">{virtualAccount?.datetime_created ? formatDate(virtualAccount?.datetime_created) : '-'}</label>}
                                    {/* <label className="font-semibold">: {formatDate(data?.invoice?.created_at)}</label> */}
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Tanggal Jatuh Tempo</label>: {" "}
                                    {isVaLoading ? <Skeleton className="h-6 w-40 ms-1" /> : <label className="font-semibold ms-1">{virtualAccount?.datetime_expired ? formatDate(virtualAccount?.datetime_expired) : '-'}</label>}
                                    {/* <label className="font-semibold">: {formatDate(data?.invoice?.due_date)}</label> */}
                                </div>
                                <div className="flex flex-row py-1 h-11 items-center">
                                    <label className="w-40">Metode Pembayaran</label>:
                                    {/* {isVaLoading ? <Skeleton className="h-6 w-40" /> : <label className="font-semibold">: {virtualAccount?.trx_id || '-'}</label>} */}
                                    <label className="font-semibold ms-1">Virtual Account</label>
                                </div>
                            </div>
                            {/* )} */}
                            <div className="col-span-4 text-center">
                                <label className="font-semibold text-base mb-2">BUKTI PEMBAYARAN</label>
                                <div className="relative w-[200px] mx-auto border border-gray-300 rounded rounded-lg p-1 overflow-hidden">
                                    <Image
                                        src={data?.invoice?.payment_proof?.payment_proof}
                                        alt="Bukti Pembayaran"
                                        width={200}
                                        height={200}
                                        className="w-30 cursor-pointer object-cover rounded-lg transition-transform duration-300 ease-in-out hover:scale-105"
                                        onClick={() => openImage(data?.invoice?.payment_proof?.payment_proof)}
                                        unoptimized
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end gap-4 border-t-2 p-4">
                        <DialogClose asChild>
                            <Button
                                color="destructive"
                                autoFocus={true}
                                className="min-w-[136px]"
                                onClick={() => setOpen(false)}
                            >
                                Close
                            </Button>
                        </DialogClose>
                        <Button
                            color="primary"
                            className="min-w-[136px]"
                            onClick={() => setIsValidationOpen(true)}
                        >
                            Verifikasi
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
            {isImageOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[99992] transition-opacity transition-scale duration-500 ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div
                        className={`relative transform transition-all duration-500 cursor-pointer ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img src={selectedImage} alt="Fullscreen" className="max-w-full max-h-screen rounded-lg" />
                        <Button
                            className="absolute w-7 h-7 top-2 right-2 text-white bg-red-500/75 cursor-pointer rounded-full p-0.5 transition-transform duration-200 hover:scale-110"
                            onClick={closeModal}
                        >
                            <Icon icon="typcn:times-outline" className="w-6 h-6 cursor-pointer" />
                        </Button>
                    </div>
                </div>
            )}

            <DialogConfirm
                open={isValidationOpen}
                onOpenChange={setIsValidationOpen}
                confirmText="Validasi"
                text="Apakah Anda yakin ingin menvalidasi pembayaran ini?"
                onConfirm={handleValidasi}
            />
        </>
    )
}
