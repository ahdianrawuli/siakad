"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [classes, setClasses] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setClasses(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Guru Asrama",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Guru",
                                value: data?.dormitory_teacher?.full_name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "NIP",
                                value: data?.dormitory_teacher?.nip,
                                col: 2,
                            },
                        ],

                    },
                    {
                        title: "Informasi Asrama",
                        rows: [
                            {
                                type: "input",
                                label: "Gedung Asrama",
                                value: data?.name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Unit Asrama",
                                value: data?.dormitory_unit?.name,
                                col: 2,
                            },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch class detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Guru Asrama"
            description={`Detail informasi Guru Asrama ${classes?.class?.class_name ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}