"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { formatDate } from "@/lib/utils";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [staff, setStaff] = useState({});

    const fetchData = async () => {
        if (!detail) return;

        try {
            const data = detail;
            setStaff(data);

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Staff",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Lengkap",
                                value: data?.name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Jenis Kelamin",
                                value: data?.gender === "LAKI_LAKI" ? "Laki-Laki" : "Perempuan",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Tanggal Lahir",
                                value: formatDate(data?.dob),
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Email",
                                value: data?.email,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Nomor Telepon",
                                value: data?.phone_number.replace('+62', '0'),
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Posisi Staff",
                                value: data?.position?.position,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Role",
                                value: data?.role?.name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Sk No",
                                value: data?.sk_no,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Tanggal Masuk",
                                value: formatDate(data?.join_date),
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Status",
                                value: data?.status === "ACTIVE" ? "Aktif" : "Nonaktif",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Alamat",
                                value: data?.address,
                                col: 1,
                            },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
        } catch (err) {
            console.error("Failed to fetch staff detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Staff"
            description={`Detail informasi Staff ${staff?.name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}
