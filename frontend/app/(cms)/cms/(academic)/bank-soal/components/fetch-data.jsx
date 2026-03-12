"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [questionBank, setQuestionBank] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setCurriculum(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Bank Soal",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Soal",
                                value: data?.questionBank?.name,
                                col: 1,
                            },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch question detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Bank Soal"
            description={`Detail Bank Soal ${questionBank?.questionBank_name ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
        />
    );
}