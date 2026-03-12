"use client"
import { useState } from "react"
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button'
import { showToast } from "@/components/customize/toast";
import { formatDate, formatCurrency } from "@/lib/utils"
import enums from "@/lib/constant/enum"
import badges from "@/lib/constant/badges"

import InputModal from "../payment/modal/input"

export default function StudentPaymentPage({ registration }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [, setCopied] = useState(false);

    const handleCopy = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            showToast('success', 'Berhasil di copy ke clipboard', 1500)
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Gagal copy: ", err);
        }
    };

    return (
        <div className="bg-card dark:bg-gray-800 rounded-lg py-4 px-4 sm:px-6 lg:px-8 mt-6 dark:text-gray-100">
            <div className="flex flex-col gap-4">
                <div className="text-center text-sm sm:text-base">
                    <span className="block">Assalammu'alaikum</span>
                    <span className="block font-semibold">Kepada Yth. Ayah / Bunda / Wali Santri</span>
                    <span className="block">Untuk melanjutkan tahapan berikutnya, Ayah / Bunda / Santri diharapkan melakukan pembayaran <strong>Biaya Pendaftaran Santri Baru</strong> melalui nomor Virtual Account berikut : </span>
                </div>
                <div className="flex flex-col lg:flex-row justify-between mt-6 gap-4">
                    <div className="text-left text-sm sm:text-base">
                        <div className="flex flex-col gap-2">
                            <div className="flex">
                                <span className="w-32 sm:w-40">INVOICE</span>
                                <span className="font-semibold">: {registration?.invoice?.invoice_number || "-"}</span>
                            </div>
                            <div className="flex">
                                <span className="w-32 sm:w-40">NAMA</span>
                                <span className="font-semibold uppercase">: {registration?.student?.name}</span>
                            </div>
                            <div className="flex">
                                <span className="w-32 sm:w-40">JENIS</span>
                                <span className="font-semibold">: {registration?.history?.[0]?.title}</span>
                            </div>
                            <div className="flex">
                                <span className="w-32 sm:w-40">TANGGAL INVOICE</span>
                                <span className="font-semibold">: {formatDate(registration?.invoice?.created_at)}</span>
                            </div>
                            <div className="flex">
                                <span className="w-32 sm:w-40">BANK</span>
                                <span className="font-semibold">: BNI</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right sm:pt-0 pt-2 ">
                        <Image
                            src="https://storage.googleapis.com/supeer-object-storage/siakad-staging/LOGO/logo-bni.png"
                            alt="Logo Bank BNI"
                            width={100}
                            height={20}
                            className="object-cover cursor-pointer overflow-hidden"
                            unoptimized
                        />

                    </div>
                </div>
                <div className="flex flex-col gap-6 mt-6 border-b-2 border-gray-300 pb-5 mb-5 dark:border-gray-600">
                    <div className="flex flex-col text-center sm:text-left sm:flex-row justify-between gap-4">
                        <div className="flex flex-col gap-2">
                            <span className="font-semibold text-base sm:text-lg">Nominal Tagihan</span>
                            <span className="text-2xl sm:text-3xl font-bold">{formatCurrency(registration?.invoice?.total_amount || 0)}</span>
                        </div>
                        <div className="inline-flex items-start sm:items-center">
                            <Button
                                variant="outline"
                                color="primary"
                                size="lg"
                                className="px-5 w-full sm:w-32 dark:text-gray-100"
                                onClick={() => handleCopy(registration?.invoice?.total_amount)}
                            >
                                Salin
                            </Button>
                        </div>
                    </div>
                    <div className="flex flex-col text-center sm:text-left sm:flex-row justify-between gap-4">
                        <div className="flex flex-col gap-2">
                            <span className="font-semibold text-base sm:text-lg">Nomor Virtual Account</span>
                            <span className="text-2xl sm:text-3xl font-bold">{registration?.invoice?.virtual_account?.[0]?.va_number ?? "-"}</span>
                        </div>
                        <div className="inline-flex items-start sm:items-center">
                            <Button
                                variant="outline"
                                color="primary"
                                size="lg"
                                className="px-5 w-full sm:w-32 dark:text-gray-100"
                                onClick={() => handleCopy(registration?.invoice?.virtual_account?.[0]?.va_number)}
                            >
                                Salin
                            </Button>
                        </div>
                    </div>
                    <div className="flex flex-col text-center sm:text-left sm:flex-row justify-between gap-4">
                        <div className="flex flex-col gap-2">
                            <span className="font-semibold text-base sm:text-lg">Status Pembayaran</span>
                            <Badge
                                variant="soft"
                                color={badges.status.invoice[registration?.invoice?.status]}
                                className="py-2 min-w-[100px] justify-center text-md"
                            >
                                {enums.status.payment[registration?.invoice?.status]}
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="text-center text-sm sm:text-base">
                    <span className="block mb-3">Refresh halaman ini jika telah melakukan pembayaran</span>
                    <Button
                        color="warning"
                        className="rounded-xl w-full sm:w-auto"
                        onClick={() => setModalOpen(true)}
                        disabled={registration?.invoice?.status !== 'WAITING_PAYMENT'}
                    >
                        Konfirmasi Pembayaran
                    </Button>
                </div>
            </div>
            <InputModal
                isOpen={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                }}
                data={registration}
            />
        </div>
    )
}