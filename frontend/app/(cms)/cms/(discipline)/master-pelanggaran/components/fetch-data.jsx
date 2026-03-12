"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [violationMaster, setViolationMaster] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setViolationMaster(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Detail Master Pelanggaran",
                        rows: [
                            {
                                type: "input",
                                label: "Kode",
                                value: data?.code,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Kategori",
                                value: data?.category,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Deskripsi",
                                value: data?.description,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Poin",
                                value: data?.point,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Rekomendasi Sanksi",
                                value: data?.recommendation_sanction,
                                col: 1,
                            },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch violation master detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Master Pelanggaran"
            description={`${violationMaster?.description ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}