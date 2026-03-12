"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";
import { formatDate } from "@/lib/utils";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [violationDetail, setViolationDetail] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setViolationDetail(data);

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Siswa",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Siswa",
                                value: data?.student?.name ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "NISN",
                                value: data?.student?.nisn ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Status",
                                value: data?.status ?? "-",
                                col: 1,
                            },
                        ],
                    },
                    {
                        title: "Informasi Pelanggaran",
                        rows: [
                            {
                                type: "input",
                                label: "Pelanggaran",
                                value: data?.violation?.description ?? "-",
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Kode Pelanggaran",
                                value: data?.violation?.code ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Kategori Pelanggaran",
                                value: data?.violation?.category ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Poin Pelanggaran",
                                value: data?.violation?.point ?? "-",
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Tanggal Pelanggaran",
                                value: formatDate(data?.committed_at),
                                col: 2,
                            },

                        ],
                    },
                    {
                        title: "Sanksi",
                        rows: [
                            {
                                type: "input",
                                label: "Rekomendasi Sanksi",
                                value: data?.violation?.recommendation_sanction ?? "-",
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Sanksi",
                                value: data?.sanction ?? "-",
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Mulai Sanksi",
                                value: formatDate(data?.sanction_effective_date),
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Akhir Sanksi",
                                value: formatDate(data?.sanction_end_date),
                                col: 2,
                            },
                        ]
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch violation detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Pelanggaran"
            description={`Detail informasi pelanggaran siswa ${violationDetail?.student?.name ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}