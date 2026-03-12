"use client"
import { useState } from "react";
import { formatDate } from "@/lib/utils";
import ViewDetail from "@/components/customize/modal/view";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [conseling, setConseling] = useState({});

    const fetchData = async () => {
        if (!detail) return;

        try {
            const data = detail;
            setConseling(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Konseling",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Santri",
                                value: data?.student?.name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "NISN",
                                value: data?.student?.nisn,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Kategori Konseling",
                                value: data?.category,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Tanggal Konseling",
                                value: formatDate(data?.date),
                                col: 2,
                            },
                            {
                                type: "textarea",
                                label: "Permasalahan",
                                value: data?.problem,
                                col: 1,
                            },
                        ],
                    },
                    {
                        title: "Hasil Konseling",
                        rows: [
                            {
                                type: "textarea",
                                label: "Catatan Konseling",
                                value: data?.notes || "-",
                                col: 1,
                            },
                            {
                                type: "textarea",
                                label: "Rencana Tindak Lanjut",
                                value: data?.action_plan || "-",
                                col: 1,
                            },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
        } catch (err) {
            console.error("Failed to fetch conseling detail", err);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Konseling"
            description={`Detail informasi Konseling ${conseling?.student?.name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}