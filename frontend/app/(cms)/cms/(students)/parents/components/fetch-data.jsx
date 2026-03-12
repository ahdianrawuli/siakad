"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import Students from "@api/students";
import { ucwords, formatCurrency } from "@/lib/utils"
import enums from "@/lib/constant/enum"

export default function FetchDataContainer({ guardian, variant, trigger = 'button', triggerText = '' }) {
    const [detailView, setDetailView] = useState(null);
    const [student, setStudent] = useState({})

    const fetchData = async () => {
        try {
            const student = guardian?.student || {}

            setStudent(guardian?.student)

            const mappedDetail = {
                group: [
                    {
                        title: 'Data Santri',
                        rows: [
                            { type: "input", label: "Nama Lengkap", value: student?.name, col: 2 },
                            { type: "input", label: "NISN", value: student?.nisn, col: 2 },
                        ]
                    },
                    {
                        title: 'Data Orang Tua',
                        rows: [
                            { type: "input", label: "Nama", value: guardian?.parent?.name, col: 2 },
                            { type: "input", label: "Pendidikan", value: enums.education[guardian?.parent?.education], col: 2 },
                            { type: "input", label: "NIK", value: guardian?.parent?.nik, col: 2 },
                            { type: "input", label: "Jenis Kelamin", value: ucwords(guardian?.parent?.gender.replace('_', ' ')), col: 2 },
                            { type: "input", label: "Nomor Handphone", value: guardian?.parent?.phone_number, col: 2 },
                            { type: "input", label: "Email", value: guardian?.parent?.email, col: 2 },
                            { type: "input", label: "Tempat Lahir", value: guardian?.parent?.place_of_birth, col: 2 },
                            { type: "input", label: "Tanggal Lahir", value: guardian?.parent?.date_of_birth, col: 2 },
                            { type: "textarea", label: "Alamat", value: `${guardian?.parent?.address} - ${guardian?.parent?.village?.name ? ucwords(guardian?.parent?.village?.name) : "-"} - ${guardian?.parent?.district?.name ? ucwords(guardian?.parent?.district?.name) : "-"} - ${guardian?.parent?.city?.name ? ucwords(guardian?.parent?.city?.name) : "-"} - ${guardian?.parent?.province?.name ? ucwords(guardian?.parent?.province?.name) : "-"} - ${guardian?.parent?.postal_code ?? "-"}`, col: 1, rows: 3 },
                            { type: "input", label: "Pekerjaan", value: enums.parent.occupations[guardian?.parent?.job], col: 2 },
                            { type: "input", label: "Pendapatan (Bulanan)", value: enums.parent.incomeRanges[guardian?.parent?.income_per_month], col: 2 },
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
            title={`Detail Orang Tua`}
            description={`Detail informasi orang tua ${guardian?.parent?.name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger={trigger}
            triggerText={triggerText}
        />
    );
}