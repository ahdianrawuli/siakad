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
                                label: "Nama Siswa",
                                value: data?.name ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "NISN",
                                value: data?.nisn ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Tahun Ajaran",
                                value: data?.registrations?.ppdb_info?.academic_year ?? "-",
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
                                value:
                                    data?.status === "DRAFT"
                                        ? "Draft"
                                        : data?.status === "ACTIVE"
                                            ? "Aktif"
                                            : "-",
                                col: 2,
                            },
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
        />
    );
}
