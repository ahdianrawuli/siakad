"use client"
import Link from "next/link";

import { useRef } from "react";
import { useLoadingStore } from "@/store";

import { Icon } from "@iconify/react";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { showToast } from "@/components/customize/toast";
import { Upload } from "lucide-react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import Masters from "@api/masters";
import Students from "@api/students";
import { userPublicAuthStore } from "@/store/public.auth.store";

const keywords = ["tahfidz", "tahfiz"];

export default function StudentDocumentPage({ registration }) {
    const fileInputRef = useRef({});
    const { setLoading } = useLoadingStore();

    const userPublic = userPublicAuthStore((state) => state.userPublic);

    if (!registration) return null;

    const handleFileChange = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/heic",
            "image/heif",
            "application/pdf"
        ];

        if (!allowedTypes.includes(file.type)) {
            showToast("error", "Hanya boleh upload JPG, PNG, HEIC, atau PDF!", 1500);
            e.target.value = "";
            return;
        }

        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            showToast("error", "Ukuran file tidak boleh lebih dari 5 MB!", 1500);
            e.target.value = "";
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("type", type);
            formData.append("file", file);

            let res;
            if (file.type === "application/pdf") {
                res = await Masters.upload.pdfForm(formData);
            } else {
                res = await Masters.upload.imageForm(formData);
            }

            if (!res?.success) {
                showToast("error", res?.message || "Upload gagal", 1500);
                setLoading(false);
                return;
            }

            const document = await Students.documents.create({
                school_id: registration?.student?.school_id,
                student_id: registration?.student?.id,
                type: type,
                url: res?.data?.url,
                user_data: userPublic
            });

            if (document.success) {
                showToast("success", "Berhasil unggah file.", 1500);
                setTimeout(() => window.location.reload(), 1500);
            } else {
                showToast("error", "Gagal menyimpan data dokumen.", 1500);
                setLoading(false);
            }
        } catch (error) {
            console.error("❌ Error upload:", error);
            showToast("error", "Terjadi kesalahan saat upload.", 1500);
            setLoading(false);
        }
    };

    const documentRequirements = [
        {
            id: "PHOTO",
            label: "Profile Picture",
            required: true,
            type: "user_data",
            note: "Jenis File yang diterima JPG, PNG Maksimal 5 MB",
        },
        {
            id: "KK",
            label: "Scan Kartu Keluarga",
            required: true,
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB",
        },
        {
            id: "KTP",
            label: "Scan KTP Kedua Orang Tua",
            required: true,
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB",
        },
        {
            id: "NISN",
            label: "Scan NISN",
            required: true,
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB",
        },
    ];

    const isPrestasi = /prestasi|akademik|akademi|akademis/i.test(registration?.path?.name?.toLowerCase() || "")
    if (isPrestasi) {
        documentRequirements.push({
            id: "RAPOR",
            label: "Rapor",
            required: true,
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB",
        })
    }

    if (keywords.some(keyword =>
        registration?.path?.name?.toLowerCase().includes(keyword.toLowerCase())
    )) {
        documentRequirements.push({
            id: "TAHFIDZ_SERTIFIKAT",
            label: "Sertifikat Tahfidz",
            required: true,
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB",
        })
    }

    const isParabekRegPath = registration?.path?.name?.toLowerCase() === 'parabek'
    if (isParabekRegPath) {
        documentRequirements.push({
            id: "PARABEK",
            label: "Surat Keterangan Warga Parabek",
            required: true,
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB"
        })
    }

    return (
        <div className="bg-card rounded-lg pt-4 pb-10 px-4 md:px-8">
            {registration?.is_document_validated === 'REJECTED' && (
                <div className="bg-red-400/50 font-semibold py-3 px-4 border rounded-md border-red-200 mb-4 text-sm">
                    <div className="flex flex-row py-2">
                        <span className="flex-items w-20 font-bold">Status </span>
                        <span className="w-2">:</span>
                        <span>{registration?.is_document_validated}</span>
                    </div>
                    <div className="flex flex-row py-2">
                        <span className="flex-items w-20 font-bold">Notes </span>
                        <span className="w-2">:</span>
                        <div className="whitespace-pre-line">
                            {registration?.document_reject_note}
                        </div>
                    </div>
                </div>
            )}
            <div className="overflow-x-auto rounded-lg border-0 sm:border border-gray-300">
                <Table className="border-b border-gray-300">
                    <TableHeader className="hidden md:table-header-group">
                        <TableRow>
                            <TableHead key="header-1">#</TableHead>
                            <TableHead key="header-2">NAMA DOKUMEN</TableHead>
                            <TableHead key="header-3" className="ltr:text-center rtl:text-center">FILES</TableHead>
                            <TableHead key="header-4" className="ltr:text-center rtl:text-center">STATUS</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {documentRequirements.map((docReq, index) => {
                            let alreadyUploaded = false;
                            if (registration?.document && registration?.is_document_validated === 'PENDING' || registration?.is_document_validated === 'APPROVED') {
                                alreadyUploaded = registration?.document.some(
                                    (doc) => doc.type === docReq.id
                                );
                            }

                            return (
                                <TableRow key={docReq.id} className="block md:table-row border md:border-0 rounded-md md:rounded-none mb-4 md:mb-0 p-4 md:p-0">
                                    <TableCell className="block md:table-cell font-bold md:font-normal dark:text-gray-100">{index + 1}</TableCell>
                                    <TableCell className="block md:table-cell md:font-normal">
                                        <span className="block font-semibold dark:text-gray-100">{`${docReq.label} (${docReq.required && 'Wajib'})`}</span>
                                        <span className="text-gray-300">{docReq.note}</span>
                                    </TableCell>
                                    <TableCell className="block md:table-cell text-center mt-3 md:mt-0">
                                        <Label>
                                            {docReq?.type === "user_data" ? (
                                                <Button
                                                    asChild
                                                    color="primary"
                                                    size="sm"
                                                >
                                                    <Link
                                                        href={registration?.student?.photo !== null ? "#" : "/public/student/profile"}
                                                        onClick={(e) => {
                                                            if (registration?.student?.photo !== null) {
                                                                e.preventDefault();
                                                            }
                                                        }}
                                                        className={registration?.student?.photo !== null ? "pointer-events-none cursor-pointer opacity-50 dark:text-gray-100" : ""}
                                                    >
                                                        <Icon className="w-4 h-4 ltr:mr-1 rtl:ml-1 dark:text-gray-100" icon="heroicons:pencil-square" />
                                                        Edit {docReq.label}
                                                    </Link>
                                                </Button>
                                            ) : (docReq?.type === "document") ? (
                                                <>
                                                    <Button
                                                        size="md"
                                                        color="success"
                                                        disabled={alreadyUploaded}
                                                        onClick={() => fileInputRef.current[docReq.id]?.click()}
                                                    >
                                                        <Upload className="mr-2 h-4 w-4" /> Upload File
                                                    </Button>
                                                    <Input
                                                        ref={(el) => (fileInputRef.current[docReq.id] = el)}
                                                        type="file"
                                                        accept=".jpg,.jpeg,.png,.pdf"
                                                        className="hidden"
                                                        onChange={(e) => handleFileChange(e, docReq.id)}
                                                    />
                                                </>
                                            ) : (
                                                <></>
                                            )}
                                        </Label>
                                    </TableCell>
                                    <TableCell className="block md:table-cell text-center mt-3 md:mt-0">
                                        <Badge
                                            color={
                                                docReq?.type === "user_data"
                                                    ? registration?.student?.photo !== null
                                                        ? "success"
                                                        : "secondary"
                                                    : docReq?.type === "document"
                                                        ? registration?.document.find(doc => doc.type === docReq.id)
                                                            ? "success"
                                                            : "secondary"
                                                        : "secondary"
                                            }
                                            variant="outline"
                                            className="text-sm py-1 px-3"
                                        >
                                            {docReq?.type === "user_data" ? (
                                                <>
                                                    {docReq?.label}{" "}
                                                    {registration?.student?.photo !== null ? "Sudah diunggah" : "Belum diunggah"}
                                                </>
                                            ) : docReq?.type === "document" ? (
                                                <>
                                                    {docReq?.label} {registration?.document.find(doc => doc.type === docReq.id) ? "Sudah diunggah" : "Belum diunggah"}
                                                </>
                                            ) : (
                                                "-"
                                            )}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}