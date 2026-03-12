"use client";
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [feeStructure, setFeeStructure] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true);

        try {
            const data = detail;
            setFeeStructure(data);

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi SPP",
                        rows: [
                            {
                                type: "input",
                                label: "Tahun Ajaran",
                                value: data?.academic_year ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Kelas",
                                value: data?.grade ? `Kelas ${data.grade}` : "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Biaya SPP",
                                value: data?.fee
                                    ? `Rp ${data.fee.toLocaleString("id-ID")}`
                                    : "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Status",
                                value: data?.status ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Program Studi",
                                value: data?.program_study ?? "-",
                                col: 1
                            }
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch SPP detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail SPP"
            description={`Struktur biaya SPP Tahun ${feeStructure?.academic_year || "-"}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}
