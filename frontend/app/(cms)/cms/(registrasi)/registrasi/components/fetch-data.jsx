"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import Students from "@api/students";
import { ucwords } from "@/lib/utils";
import enums from "@/lib/constant/enum";

export default function FetchDataContainer({ studentId, variant, trigger = 'button', triggerText = '' }) {
    const [detailView, setDetailView] = useState(null);
    const [student, setStudent] = useState({})

    const fetchData = async () => {
        if (!studentId) return;

        try {
            const res = await Students.detail(studentId);
            const data = res?.data;

            setStudent(data)

            const siblings_student = data.siblings_student

            const wali = data?.guardians?.find(g => g.relationship === "OTHER")?.parent || null;
            const waliRows = wali
                ? [
                    { type: "separator" },
                    { type: "subtitle", label: "Wali" },
                    { type: "input", label: "Nama", value: wali?.name, col: 2 },
                    { type: "input", label: "Pendidikan", value: enums?.education?.[wali?.education], col: 2 },
                    { type: "input", label: "NIK", value: wali?.nik, col: 2 },
                    { type: "input", label: "Jenis Kelamin", value: ucwords(wali?.gender?.replace('_', ' ')), col: 2 },
                    { type: "input", label: "Nomor Handphone", value: wali?.phone_number, col: 2 },
                    { type: "input", label: "Email", value: wali?.email, col: 2 },
                    { type: "input", label: "Tempat Lahir", value: wali?.place_of_birth, col: 2 },
                    { type: "input", label: "Tanggal Lahir", value: wali?.date_of_birth, col: 2 },
                    { type: "textarea", label: "Alamat", value: wali?.address, col: 1 },
                    { type: "input", label: "Provinsi", value: wali?.province?.name, col: 2 },
                    { type: "input", label: "Kabupaten / Kota", value: wali?.city?.name, col: 2 },
                    { type: "input", label: "Kecamatan", value: wali?.district?.name, col: 3 },
                    { type: "input", label: "Kelurahan", value: wali?.village?.name, col: 3 },
                    { type: "input", label: "Kode POS", value: wali?.postal_code, col: 3 },
                    { type: "input", label: "Pekerjaan", value: enums?.parent?.occupations?.[wali?.job], col: 2 },
                    { type: "input", label: "Pendapatan (Bulanan)", value: enums?.parent?.incomeRanges?.[wali?.income_per_month], col: 2 },
                ]
                : [];

            const mappedDetail = {
                group: [
                    {
                        title: 'Data Calon Santri',
                        rows: [
                            { type: "input", label: "Nama Lengkap", value: data?.name, col: 2 },
                            { type: "input", label: "Jenis Kelamin", value: ucwords(data?.gender.replace('_', ' ')), col: 2 },
                            { type: "input", label: "Tempat Lahir", value: data?.place_of_birth, col: 2 },
                            { type: "input", label: "Tanggal Lahir", value: data?.date_of_birth, col: 2 },
                            { type: "textarea", label: "Alamat", value: data?.address, col: 1, rows: 2 },
                            { type: "input", label: "Provinsi", value: data?.province?.name, col: 2 },
                            { type: "input", label: "Kabupaten / Kota", value: data?.city?.name, col: 2 },
                            { type: "input", label: "Kecamatan", value: data?.district?.name, col: 3 },
                            { type: "input", label: "Kelurahan", value: data?.village?.name, col: 3 },
                            { type: "input", label: "Kode POS", value: data?.postal_code, col: 3 },
                            { type: "input", label: "Anak ke-", value: data?.birth_order, col: 2 },
                            { type: "input", label: "Jumlah Bersaudara", value: data?.number_of_siblings, col: 2 },
                            { type: "input", label: "Apakah Ada Saudara Mondok ?", value: siblings_student.length !== 0 ? 'Ya' : 'Tidak', col: 3 },
                            { type: "input", label: "Nama Saudara", value: siblings_student.length !== 0 ? siblings_student?.[0]?.name : '-', col: 3 },
                            { type: "input", label: "Kelas Saudara", value: siblings_student.length !== 0 ? siblings_student?.[0].level : '-', col: 3 },
                        ],
                    },
                    {
                        title: 'Riwayat Pendidikan',
                        rows: [
                            { type: "input", label: "Sekolah Asal", value: data?.school_origin, col: 2 },
                            { type: "input", label: "NPSN Sekolah Asal", value: data?.school_origin_npsn, col: 2 },
                            { type: "input", label: "NISN", value: data?.nisn, col: 2 },
                            { type: "input", label: "No KK", value: data?.no_kk, col: 2 },
                            { type: "input", label: "NIK", value: data?.nik, col: 2 },
                        ]
                    },
                    {
                        title: 'Data Pribadi Orang Tua / Wali',
                        rows: [
                            { type: "subtitle", label: "Ayah" },
                            { type: "input", label: "Nama", value: data?.guardians?.[0]?.parent?.name, col: 2 },
                            { type: "input", label: "Pendidikan", value: enums?.education?.[data?.guardians?.[0]?.parent?.education], col: 2 },
                            { type: "input", label: "NIK", value: data?.guardians?.[0]?.parent?.nik, col: 2 },
                            { type: "input", label: "Jenis Kelamin", value: ucwords(data?.guardians?.[0]?.parent?.gender.replace('_', ' ')), col: 2 },
                            { type: "input", label: "Nomor Handphone", value: data?.guardians?.[0]?.parent?.phone_number, col: 2 },
                            { type: "input", label: "Email", value: data?.guardians?.[0]?.parent?.email, col: 2 },
                            { type: "input", label: "Tempat Lahir", value: data?.guardians?.[0]?.parent?.place_of_birth, col: 2 },
                            { type: "input", label: "Tanggal Lahir", value: data?.guardians?.[0]?.parent?.date_of_birth, col: 2 },
                            { type: "textarea", label: "Alamat", value: data?.guardians?.[0]?.parent?.address, col: 1, rows: 3 },
                            { type: "input", label: "Provinsi", value: data?.guardians?.[0]?.parent?.province?.name, col: 2 },
                            { type: "input", label: "Kabupaten / Kota", value: data?.guardians?.[0]?.parent?.city?.name, col: 2 },
                            { type: "input", label: "Kecamatan", value: data?.guardians?.[0]?.parent?.district?.name, col: 3 },
                            { type: "input", label: "Keluharan", value: data?.guardians?.[0]?.parent?.village?.name, col: 3 },
                            { type: "input", label: "Kode POS", value: data?.guardians?.[0]?.parent?.postal_code, col: 3 },
                            { type: "input", label: "Pekerjaan", value: enums?.parent?.occupations?.[data?.guardians?.[0]?.parent?.job], col: 2 },
                            { type: "input", label: "Pendapatan (Bulanan)", value: enums?.parent?.incomeRanges?.[data?.guardians?.[0]?.parent?.income_per_month], col: 2 },
                            { type: "separator" },
                            { type: "subtitle", label: "Ibu" },
                            { type: "input", label: "Nama", value: data?.guardians?.[1]?.parent?.name, col: 2 },
                            { type: "input", label: "Pendidikan", value: enums?.education?.[data?.guardians?.[1]?.parent?.education], col: 2 },
                            { type: "input", label: "NIK", value: data?.guardians?.[1]?.parent?.nik, col: 2 },
                            { type: "input", label: "Jenis Kelamin", value: ucwords(data?.guardians?.[1]?.parent?.gender.replace('_', ' ')), col: 2 },
                            { type: "input", label: "Nomor Handphone", value: data?.guardians?.[1]?.parent?.phone_number, col: 2 },
                            { type: "input", label: "Email", value: data?.guardians?.[1]?.parent?.email, col: 2 },
                            { type: "input", label: "Tempat Lahir", value: data?.guardians?.[1]?.parent?.place_of_birth, col: 2 },
                            { type: "input", label: "Tanggal Lahir", value: data?.guardians?.[1]?.parent?.date_of_birth, col: 2 },
                            { type: "textarea", label: "Alamat", value: data?.guardians?.[1]?.parent?.address, col: 1 },
                            { type: "input", label: "Provinsi", value: data?.guardians?.[1]?.parent?.province?.name, col: 2 },
                            { type: "input", label: "Kabupaten / Kota", value: data?.guardians?.[1]?.parent?.city?.name, col: 2 },
                            { type: "input", label: "Kecamatan", value: data?.guardians?.[1]?.parent?.district?.name, col: 3 },
                            { type: "input", label: "Keluharan", value: data?.guardians?.[1]?.parent?.village?.name, col: 3 },
                            { type: "input", label: "Kode POS", value: data?.guardians?.[1]?.parent?.postal_code, col: 3 },
                            { type: "input", label: "Pekerjaan", value: enums?.parent?.occupations?.[data?.guardians?.[1]?.parent?.job], col: 2 },
                            { type: "input", label: "Pendapatan (Bulanan)", value: enums?.parent?.incomeRanges?.[data?.guardians?.[1]?.parent?.income_per_month], col: 2 },
                            ...waliRows
                        ]
                    }
                ],
            };

            setDetailView(mappedDetail);
        } catch (err) {
            console.error("Failed to fetch detail", err);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title={`Detail Santri`}
            description={`Detail informasi santri ${student?.name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger={trigger}
            triggerText={triggerText}
        />
    );
}