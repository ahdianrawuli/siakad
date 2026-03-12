"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [syllabus, setSyllabus] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setSyllabus(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Silabus",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Silabus",
                                value: data?.Syllabus?.name,
                                col: 1,
                            },
                        ],

                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch syllabus detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Silabus"
            description={`Detail informasi Silabus ${syllabus?.syllabus_name ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"

        />
    );
}