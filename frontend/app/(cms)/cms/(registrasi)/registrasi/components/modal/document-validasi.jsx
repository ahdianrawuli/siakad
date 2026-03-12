"use client";
import React, { useState, useRef, useEffect } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from '@/components/ui/input';

import { Icon } from "@iconify/react";
import { Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import ConfirmationDialog from "@/components/confirmation-dialog"

import CreateFormData from "../form-data/reject-document";
import {
    FormModal
} from "@/components/customize/form-modal"

import { formatDate, formatTime } from "@/lib/utils"
import FormElement from "@/components/customize/form-element";
import { showToast } from "@/components/customize/toast";

import Masters from "@api/masters";
import Students from "@api/students";
import { useLoadingStore } from "@/store";

const keywords = ["tahfidz", "tahfiz"];

export default function DocumentListsValidation({
    open,
    setOpenDocumentValidation,
    fetchData,
    student,
    registration,
    userData
}) {
    const [isDocumentViewOpen, setIsDocumentViewOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [documents, setDocuments] = useState([])
    const [documentType, setDocumentType] = useState("");
    const [documentUrl, setDocumentUrl] = useState("");
    const [zoom, setZoom] = useState(1);
    const contentRef = useRef(null);
    const [openVerificationDialog, setOpenVerificationDialog] = useState(false)
    const [openRejectModal, setOpenRejectModal] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData());
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
    const handleReset = () => setZoom(1);

    useEffect(() => {
        setDocuments(student?.registrations?.document || [])
    }, [student])

    const viewDocument = (docId) => {
        if (docId === "PHOTO") {
            setDocumentType("image")
            setDocumentUrl(student?.photo)
            setIsDocumentViewOpen(true)
        } else {
            const document = documents.find(doc => doc.type === docId);
            const fileType = (() => {
                if (/\.(jpeg|jpg|png|gif|png|webp)$/i.test(document?.url)) return "image";
                if (/\.pdf$/i.test(document?.url)) return "pdf";
                return "other";
            })();

            setDocumentType(fileType)
            setDocumentUrl(document?.url)
            setIsDocumentViewOpen(true)
        }
    }

    const validateDocument = async (status) => {
        setLoading(true)
        try {
            const response = await Students.registration.update.data(student?.id, {
                validate_document: status
            })

            if (response.success) {
                fetchData()
                setOpenDocumentValidation(false)
                setTimeout(() => {
                    setLoading(false)
                }, 2000);
            } else {
                showToast("error", response.message, 2000);
                setTimeout(() => {
                    setLoading(false)
                }, 2000);
            }
        } catch (error) {
            console.error('Error Validate Document : ', error)
            showToast("error", "Gagal Validasi Dokumen Santri", 2000);
            setTimeout(() => {
                setLoading(false)
            }, 2000);
        }
    }

    useEffect(() => {
        if (isDocumentViewOpen) {
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setTimeout(() => setIsVisible(false), 50);
        }
    }, [isDocumentViewOpen]);

    const closeModal = () => {
        setIsVisible(false);
        setTimeout(() => {
            setIsDocumentViewOpen(false);
            setZoom(1);
        }, 200);
    };

    const documentRequirements = [
        { id: "PHOTO", label: "Profile Picture", type: "user_data", note: "Jenis File yang diterima JPG, PNG Maksimal 5 MB", },
        { id: "KK", label: "Scan Kartu Keluarga", type: "document", note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB", },
        { id: "KTP", label: "Scan KTP Kedua Orang Tua", type: "document", note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB", },
        { id: "NISN", label: "Scan NISN", type: "document", note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB", },
    ];

    const isPrestasi = /prestasi|akademik|akademi|akademis/i.test(registration?.path?.name?.toLowerCase() || "")
    if (isPrestasi) {
        documentRequirements.push({
            id: "RAPOR",
            label: "Rapor",
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB"
        })
    }

    if (keywords.some(keyword =>
        registration?.path?.name?.toLowerCase().includes(keyword.toLowerCase())
    )) {
        documentRequirements.push({
            id: "TAHFIDZ_SERTIFIKAT",
            label: "Sertifikat Tahfidz",
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB"
        })
    }

    const isParabekRegPath = registration?.path?.name?.toLowerCase() === 'parabek'
    if (isParabekRegPath) {
        documentRequirements.push({
            id: "PARABEK",
            label: "Surat Keterangan Warga Parabek",
            type: "document",
            note: "Jenis File yang diterima JPG, PNG, dan PDF Maksimal 5 MB"
        })
    }

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;

        setTimeout(() => {
            el.scrollTo({
                left: (el.scrollWidth - el.clientWidth) / 2,
                top: (el.scrollHeight - el.clientHeight) / 2,
                behavior: "smooth",
            });
        }, 50);
    }, [zoom]);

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
                validate_document: "REJECTED",
                document_reject_note: formData.items.document_reject_note.value
            }

            const response = await Students.registration.update.data(student?.id, dataSubmit)

            if (response.success) {
                setOpenRejectModal(false)
                showToast("success", `Dokumen Santri berhasil di-Reject`, 2000);
                setTimeout(() => {
                    fetchData()
                    setLoading(false)
                }, 2000)
            } else {
                showToast("error", `Dokumen Santri gagal di-Reject`, 1500);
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

    const handleFileChange = async (e, type) => {
        setLoading(true);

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

            if (type === "PHOTO") {
                const updateUser = await Students.update(student?.id, {
                    photo: res.data.url
                });

                if (updateUser.success) {
                    student.photo = updateUser?.data?.photo
                    showToast("success", "Berhasil menyimpan data foto santri.", 1500);
                    setTimeout(() =>
                        fetchData(),
                        setLoading(false)
                        , 1500);
                } else {
                    showToast("error", "Gagal menyimpan data foto santri.", 1500);
                    setLoading(false);
                }
                return;
            }

            // For other document types
            const document = await Students.documents.create({
                school_id: student?.school_id,
                student_id: student?.id,
                type,
                url: res.data.url,
                user_data: userData
            });

            if (document.success) {
                setDocuments(prev => {
                    const exists = prev.some(doc => doc.type === type);

                    if (exists) {
                        return prev.map(doc =>
                            doc.type === type
                                ? { ...doc, url: document?.data?.url }
                                : doc
                        );
                    }

                    return [
                        ...prev,
                        {
                            type,
                            url: document?.data?.url,
                            created_at: new Date().toISOString(),
                        }
                    ];
                });

                showToast("success", "Berhasil unggah file.", 1500);
                setTimeout(() =>
                    fetchData(),
                    setLoading(false)
                    , 1500);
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

    return (
        <>
            <Dialog open={open} className="z-[8881]">
                <DialogContent hiddenCloseIcon size="6xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">Validasi</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                Validasi Dokument Santri
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    <div className="h-[300px] sm:h-[450px] max-h-[60vh] overflow-y-auto py-2 px-5">
                        <div className="grid grid-cols-12 gap-3 py-2">
                            <div className="col-span-12">
                                <Table className="border-b border-gray-300">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>#</TableHead>
                                            <TableHead>NAMA DOKUMEN</TableHead>
                                            <TableHead className="text-center">FILES</TableHead>
                                            <TableHead className="text-center">UPLOAD</TableHead>
                                            <TableHead className="text-center">STATUS</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {documentRequirements.map((docReq, index) => {
                                            let alreadyUploaded = documents?.some(
                                                (doc) => doc.type === docReq.id
                                            );

                                            let viewDocDisabled = !documents.find(doc => doc.type === docReq.id)

                                            if (docReq?.type === "user_data") {
                                                alreadyUploaded = !!student?.photo;
                                                viewDocDisabled = !student?.photo;
                                            }

                                            return (
                                                <TableRow key={docReq.id}>
                                                    <TableCell>{index + 1}</TableCell>
                                                    <TableCell>
                                                        <span className="block font-semibold">{docReq.label}</span>
                                                        <span className="text-gray-300">{docReq.note}</span>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <Button
                                                            size="md"
                                                            color="info"
                                                            variant="outline"
                                                            disabled={viewDocDisabled}
                                                            onClick={() => viewDocument(docReq.id)}
                                                        >
                                                            <Icon icon="hugeicons:file-view" className="mr-2 h-4 w-4" /> View File
                                                        </Button>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <>
                                                            <Button
                                                                size="md"
                                                                color="success"
                                                                // disabled={alreadyUploaded}
                                                                onClick={() => inputRefs.current[docReq.id]?.click()}
                                                            >
                                                                <Upload className="mr-2 h-4 w-4" /> Upload File
                                                            </Button>
                                                            <Input
                                                                ref={(el) => (inputRefs.current[docReq.id] = el)}
                                                                type="file"
                                                                accept=".jpg,.jpeg,.png,.pdf"
                                                                className="hidden"
                                                                onChange={(e) => handleFileChange(e, docReq.id)}
                                                            />
                                                        </>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <Badge
                                                            color={
                                                                alreadyUploaded ? "primary" : "warn"
                                                            }
                                                            variant="outline"
                                                            className="text-sm py-1 px-3"
                                                        >
                                                            {docReq.label} {alreadyUploaded ? "Sudah diunggah" : "Belum diunggah"}
                                                        </Badge>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
                                    </TableBody>
                                </Table>
                            </div>
                            {registration?.is_document_validated === 'REJECTED' && (
                                <div className="col-span-12 bg-red-400/50 font-semibold py-3 px-4 border rounded-md border-red-200 mb-4 text-sm">
                                    <div className="flex flex-row py-2">
                                        <span className="flex-items w-28 font-bold">Status </span>
                                        <span className="w-2">:</span>
                                        <span>{registration?.is_document_validated}</span>
                                    </div>
                                    <div className="flex flex-row py-2">
                                        <span className="flex-items w-28 font-bold">Notes </span>
                                        <span className="w-2">:</span>
                                        <div className="whitespace-pre-line">
                                            {registration?.document_reject_note}
                                        </div>
                                    </div>
                                    {registration?.rejected && (
                                        <div className="flex flex-row py-2">
                                            <span className="flex-items w-28 font-bold">Ditolak Oleh </span>
                                            <span className="w-2">:</span>
                                            <div className="whitespace-pre-line">
                                                {`${registration?.rejected?.name} (${formatDate(registration?.rejected?.at)} - ${formatTime(registration?.rejected?.at)} WIB)`}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-4 border-t-2 p-4">
                        <DialogClose asChild>
                            <Button
                                color="destructive"
                                className="min-w-[136px]"
                                onClick={() => setOpenDocumentValidation(false)}
                            >
                                Close
                            </Button>
                        </DialogClose>
                        <Button
                            color="warning"
                            className="min-w-[136px]"
                            disabled={registration?.is_document_validated !== 'PENDING'}
                            onClick={() => setOpenRejectModal(true)}
                        >
                            {registration?.is_document_validated === 'APPROVED' ? "Approved" : (registration?.is_document_validated === 'REJECTED' ? "Rejected" : "Reject")}
                        </Button>
                        <Button
                            color="primary"
                            className="min-w-[136px]"
                            disabled={registration?.is_document_validated !== 'PENDING'}
                            onClick={() => setOpenVerificationDialog(true)}
                        >
                            {registration?.is_document_validated === 'APPROVED' ? "Approved" : (registration?.is_document_validated === 'REJECTED' ? "Rejected" : "Verifikasi")}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {isDocumentViewOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99992] transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}
                >
                    <div className="relative flex flex-col items-center">
                        <div className="relative overflow-auto h-[90vh] max-w-[90vw] border rounded-md bg-black bg-opacity-100">
                            <div
                                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                                className="transition-transform duration-300"
                            >
                                {documentType === "image" ? (
                                    <img src={documentUrl} alt="Fullscreen" className="mx-auto h-[90vh]" />
                                ) : (
                                    <iframe
                                        src={documentUrl}
                                        title="PDF Viewer"
                                        className="w-[90vw] h-[90vh] border rounded-md"
                                    />
                                )}
                            </div>
                        </div>

                        <Button
                            className="absolute top-4 right-4 w-8 h-8 text-white bg-red-500 rounded-full p-0.5"
                            onClick={closeModal}
                        >
                            <Icon icon="typcn:times-outline" className="w-6 h-6" />
                        </Button>
                    </div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        <Button size="sm" onClick={handleZoomOut}>
                            <Icon icon="icon-park-outline:zoom-out" className="w-5 h-5" />
                        </Button>
                        <Button size="sm" onClick={handleReset}>
                            <Icon icon="mdi:restore" className="w-5 h-5" />
                        </Button>
                        <Button size="sm" onClick={handleZoomIn}>
                            <Icon icon="icon-park-outline:zoom-in" className="w-5 h-5" />
                        </Button>
                    </div>

                </div>
            )}
            <ConfirmationDialog
                open={openVerificationDialog}
                onConfirm={() => validateDocument('APPROVED')}
                onClose={() => setOpenVerificationDialog(false)}
                description="Apakah kamu yakin menverifikasi document pendaftaran santri ini? Tindakan tidak dapat dikembalikan!"
                toastMessage="Sukses menverifikasi document pendaftaran santri"
                buttonText="Verifikasi"
            />
            <Dialog open={openRejectModal} onOpenChange={() => setOpenRejectModal(false)}>
                <DialogContent hiddenCloseIcon size="3xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8884]" overlayClass="z-[8884]">
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">Reject Document </DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                Reject Document Pendaftaran Santri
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