"use client"
import { useEffect, useState, useRef } from "react";
import { useLoadingStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import Image from "next/image";
import { Upload } from "lucide-react";
import enums from "@/lib/constant/enum"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";

import { Input } from '@/components/ui/input';

import coverImage from "@/public/images/other/wallpaper-students.png"
import noProfilePict from "@/public/images/other/no-profile-picture.png"
import FlextextRender from "@/components/customize/flextext-render"
import { showToast } from "@/components/customize/toast";

import { formatCurrency, formatDate, ucwords } from "@/lib/utils"
import Masters from "@api/masters"
import Students from "@api/students"

export default function StudentProfilPage({ registration }) {
    const fileInputRef = useRef({});
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState();
    const [isVisible, setIsVisible] = useState(false);
    const { setLoading } = useLoadingStore();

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
        setIsImageOpen(false)
    };

    const handleFileChange = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.type.startsWith("image/")) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setPreviewUrl(null);
        }

        const allowedTypes = ["image/jpeg", "image/png"];
        if (!allowedTypes.includes(file.type)) {
            setPreviewUrl(null);
            showToast("error", "Hanya boleh upload JPG, PNG, atau PDF!", 1500);
            e.target.value = "";
            return;
        }

        const maxSize = 5 * 1024 * 1024; // 5 MB
        if (file.size > maxSize) {
            setPreviewUrl(null);
            showToast("error", "Ukuran file tidak boleh lebih dari 5 MB!", 1500);
            e.target.value = "";
            return;
        }

        try {
            const formData = new FormData();
            formData.append("type", type);
            formData.append("file", file);

            const res = await Masters.upload.imageForm(formData);

            if (res?.success) {
                await Students.update(registration?.student?.id, {
                    photo: res?.data?.filename,
                });

                showToast("success", "Berhasil merubah Profile Picture.", 1500);
            }

        } catch (error) {
            console.error("❌ Error upload:", error);
            showToast("error", "Terjadi kesalahan saat upload.", 1500);
            setLoading(false);
        }
    };

    const schoolOriginInfo = [
        {
            icon: "flowbite:school-outline",
            label: "Sekolah Asal",
            value: registration?.student?.school_origin
        },
        {
            icon: "la:school",
            label: "NPSN Sekolah Asal",
            value: registration?.student?.school_origin_npsn
        },
        {
            icon: "hugeicons:student-card",
            label: "NISN",
            value: registration?.student?.nisn
        },
        {
            icon: "healthicons:ui-folder-family-outline",
            label: "No. KK",
            value: registration?.student?.no_kk
        },
        {
            icon: "mingcute:idcard-line",
            label: "NIK",
            value: registration?.student?.nik
        },
    ]

    const mappedStudent = {
        group: [
            {
                rows: [
                    { type: "flextext", label: "Nama Lengkap", value: registration?.student?.name, col: 2 },
                    { type: "flextext", label: "Jenis Kelamin", value: enums.gender[registration?.student?.gender], col: 2 },
                    { type: "flextext", label: "Tempat Lahir", value: registration?.student?.place_of_birth, col: 2 },
                    { type: "flextext", label: "Tanggal Lahir", value: formatDate(registration?.student?.date_of_birth), col: 2 },
                    { type: "flextextarea", label: "Alamat", value: `${registration?.student?.address} - ${registration?.student?.village?.name ? ucwords(registration?.student?.village?.name) : "-"} - ${registration?.student?.district?.name ? ucwords(registration?.student?.district?.name) : "-"} - ${registration?.student?.city?.name ? ucwords(registration?.student?.city?.name) : "-"} - ${registration?.student?.province?.name ? ucwords(registration?.student?.province?.name) : "-"} - ${registration?.student?.postal_code ?? "-"}`, col: 1, rows: 3 },
                    { type: "flextext", label: "Anak Ke -", value: registration?.student?.birth_order, col: 2 },
                    { type: "flextext", label: "Jumlah Bersaudara", value: registration?.student?.number_of_siblings, col: 2 },
                ]
            },
        ],
    };

    const mappedFather = {
        group: [
            {
                title: "Ayah",
                rows: [
                    { type: "flextext", label: "Nama", value: registration?.student?.guardians?.[0]?.parent?.name, col: 2 },
                    { type: "flextext", label: "Pendidikan", value: registration?.student?.guardians?.[0]?.parent?.education, col: 2 },
                    { type: "flextext", label: "NIK", value: registration?.student?.guardians?.[0]?.parent?.nik, col: 2 },
                    { type: "flextext", label: "Jenis Kelamin", value: ucwords(registration?.student?.guardians?.[0]?.parent?.gender.replace('_', ' ')), col: 2 },
                    { type: "flextext", label: "Nomor Handphone", value: registration?.student?.guardians?.[0]?.parent?.phone_number, col: 2 },
                    { type: "flextext", label: "Email", value: registration?.student?.guardians?.[0]?.parent?.email, col: 2 },
                    { type: "flextext", label: "Tempat Lahir", value: registration?.student?.guardians?.[0]?.parent?.place_of_birth, col: 2 },
                    { type: "flextext", label: "Tanggal Lahir", value: formatDate(registration?.student?.guardians?.[0]?.parent?.date_of_birth), col: 2 },
                    { type: "flextextarea", label: "Alamat", value: `${registration?.student?.guardians?.[0]?.parent?.address} - ${registration?.student?.guardians?.[0]?.parent?.village?.name ? ucwords(registration?.student?.guardians?.[0]?.parent?.village?.name) : "-"} - ${registration?.student?.guardians?.[0]?.parent?.district?.name ? ucwords(registration?.student?.guardians?.[0]?.parent?.district?.name) : "-"} - ${registration?.student?.guardians?.[0]?.parent?.city?.name ? ucwords(registration?.student?.guardians?.[0]?.parent?.city?.name) : "-"} - ${registration?.student?.guardians?.[0]?.parent?.province?.name ? ucwords(registration?.student?.guardians?.[0]?.parent?.province?.name) : "-"} - ${registration?.student?.guardians?.[0]?.parent?.postal_code ?? "-"}`, col: 1, rows: 3 },
                    { type: "flextext", label: "Pekerjaan", value: enums.parent.occupations[registration?.student?.guardians?.[0]?.parent?.job], col: 2 },
                    { type: "flextext", label: "Pendapatan (Bulanan)", value: enums.parent.incomeRanges[registration?.student?.guardians?.[0]?.parent?.income_per_month], col: 2 },
                ]
            },
        ]
    };

    const mappedMother = {
        group: [

            {
                title: "Ibu",
                rows: [
                    { type: "flextext", label: "Nama", value: registration?.student?.guardians?.[1]?.parent?.name, col: 2 },
                    { type: "flextext", label: "Pendidikan", value: registration?.student?.guardians?.[1]?.parent?.education, col: 2 },
                    { type: "flextext", label: "NIK", value: registration?.student?.guardians?.[1]?.parent?.nik, col: 2 },
                    { type: "flextext", label: "Jenis Kelamin", value: ucwords(registration?.student?.guardians?.[1]?.parent?.gender.replace('_', ' ')), col: 2 },
                    { type: "flextext", label: "Nomor Handphone", value: registration?.student?.guardians?.[1]?.parent?.phone_number, col: 2 },
                    { type: "flextext", label: "Email", value: registration?.student?.guardians?.[1]?.parent?.email, col: 2 },
                    { type: "flextext", label: "Tempat Lahir", value: registration?.student?.guardians?.[1]?.parent?.place_of_birth, col: 2 },
                    { type: "flextext", label: "Tanggal Lahir", value: formatDate(registration?.student?.guardians?.[1]?.parent?.date_of_birth), col: 2 },
                    { type: "flextextarea", label: "Alamat", value: `${registration?.student?.guardians?.[1]?.parent?.address} - ${registration?.student?.guardians?.[1]?.parent?.village?.name ? ucwords(registration?.student?.guardians?.[1]?.parent?.village?.name) : "-"} - ${registration?.student?.guardians?.[1]?.parent?.district?.name ? ucwords(registration?.student?.guardians?.[1]?.parent?.district?.name) : "-"} - ${registration?.student?.guardians?.[1]?.parent?.city?.name ? ucwords(registration?.student?.guardians?.[1]?.parent?.city?.name) : "-"} - ${registration?.student?.guardians?.[1]?.parent?.province?.name ? ucwords(registration?.student?.guardians?.[1]?.parent?.province?.name) : "-"} - ${registration?.student?.guardians?.[1]?.parent?.postal_code ?? "-"}`, col: 1, rows: 3 },
                    { type: "flextext", label: "Pekerjaan", value: enums.parent.occupations[registration?.student?.guardians?.[1]?.parent?.job], col: 2 },
                    { type: "flextext", label: "Pendapatan (Bulanan)", value: enums.parent.incomeRanges[registration?.student?.guardians?.[1]?.parent?.income_per_month], col: 2 },
                ]
            },
        ],
    };

    return (
        <>
            <Card className="mt-6 rounded-t-2xl ">
                <CardContent className="p-0">
                    <div className="relative h-[200px] lg:h-[296px] rounded-t-2xl w-full object-cover bg-no-repeat"
                        style={{ backgroundImage: `url(${coverImage.src})`, backgroundSize: `100%`, backgroundPosition: `center` }}
                    >
                        <div className="flex items-center gap-4 absolute left-1/2 -translate-x-1/2 bottom-[50px] lg:left-10 lg:translate-x-0 lg:-bottom-2">
                            <div className="h-28 w-28 lg:h-40 lg:w-40 rounded-full bg-white overflow-hidden border-4 border-blue-500">
                                <Image
                                    src={previewUrl || registration?.student?.photo || noProfilePict}
                                    alt="Profile Picture"
                                    width={160}
                                    height={160}
                                    className="object-cover cursor-pointer rounded-full overflow-hidden"
                                    onClick={() => openImage(previewUrl || registration?.student?.photo || noProfilePict.src)}
                                    unoptimized
                                />
                            </div>
                            <div>
                                {/* <div className="text-xl lg:text-2xl font-semibold text-primary-foreground mb-1">{school.school_name}</div>
                            <div className="text-lg lg:text-xl font-medium text-default-100 dark:text-default-900 pb-1.5">{school?.foundation?.name}</div> */}
                            </div>
                        </div>
                        <Button
                            className="absolute left-1/2 -translate-x-1/2 bottom-3 lg:translate-x-0 lg:bottom-5 lg:right-6 lg:left-auto rounded px-5 flex dark:text-gray-100"
                            size="md"
                            onClick={() => fileInputRef.current["PHOTO"]?.click()}
                        >
                            <Icon className="w-4 h-4 ltr:mr-1 rtl:ml-1" icon="fluent-mdl2:profile-search" /> Change Profile Picture
                        </Button>

                        <Input
                            ref={(el) => (fileInputRef.current["PHOTO"] = el)}
                            type="file"
                            accept=".jpg,.jpeg,.png"
                            className="hidden"
                            onChange={(e) => handleFileChange(e, "PHOTO")}
                        />
                    </div>
                </CardContent>
            </Card>
            <div className="pt-2 grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <Card className="min-h-[275px]">
                        <CardHeader className="border-none mb-0">
                            <CardTitle className="text-lg font-medium text-default-800">
                                <div className="flex-none flex gap-1.5">
                                    <span className="pt-0.5">{<Icon icon="ph:student-duotone" className="w-5 h-5" />}</span>
                                    <span className="w-full">Riwayat Pendidikan</span>
                                </div>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4">
                            <ul className="mt-2 space-y-4">
                                {
                                    schoolOriginInfo.map((item, index) => (
                                        <li
                                            key={`user-info-${index}`}
                                            className="flex"
                                        >
                                            <div className="flex-none 2xl:w-44 flex gap-1.5">
                                                <span className="pt-1">{<Icon icon={item.icon} className="w-4 h-4 text-primary" />}</span>
                                                <span className="text-sm font-medium text-default-800">{item?.label}</span>
                                            </div>
                                            <div className="px-1">:</div>
                                            <div className="flex-1 text-sm text-default-700">{item.value}</div>
                                        </li>
                                    ))
                                }
                            </ul>
                        </CardContent>
                    </Card>
                </div>
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    <Card className="min-h-[275px]">
                        <CardHeader className="border-none mb-0">
                            <CardTitle className="text-lg font-medium text-default-800">
                                <div className="flex-none flex gap-1.5">
                                    <span className="pt-1">{<Icon icon="fluent:book-information-20-regular" className="w-5 h-5" />}</span>
                                    <span className="w-full">Data Calon Santri</span>
                                </div>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4">
                            <FlextextRender mappedDetail={mappedStudent} />
                        </CardContent>
                    </Card>
                </div>
                <div className="col-span-12 grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-6 space-y-6">
                        <Card className="min-h-[445px]">
                            <CardHeader className="border-none mb-0">
                                <CardTitle className="text-lg font-medium text-default-800">
                                    <div className="flex-none flex gap-1.5">
                                        <span className="pt-1">{<Icon icon="fluent:book-information-20-regular" className="w-5 h-5" />}</span>
                                        <span className="w-full">Data Orang Tua </span>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="px-4">
                                <FlextextRender mappedDetail={mappedFather} />
                            </CardContent>
                        </Card>
                    </div>
                    <div className="col-span-12 lg:col-span-6 space-y-6">
                        <Card className="min-h-[445px]">
                            <CardHeader className="border-none mb-0">
                                <CardTitle className="text-lg font-medium text-default-800">
                                    <div className="flex-none flex gap-1.5">
                                        <span className="pt-1">{<Icon icon="fluent:book-information-20-regular" className="w-5 h-5" />}</span>
                                        <span className="w-full">Data Orang Tua </span>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="px-4">
                                <FlextextRender mappedDetail={mappedMother} />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
            {isImageOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[99992] transition-opacity transition-scale duration-500 ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                >
                    <div
                        className={`relative transform transition-all duration-500 cursor-pointer ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                            }`}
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
        </>
    )
};