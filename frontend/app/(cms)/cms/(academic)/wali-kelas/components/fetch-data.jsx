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
                        title: "Informasi Wali Kelas",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Guru",
                                value: data?.teacher?.name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "NIP",
                                value: data?.teacher?.nip,
                                col: 2,
                            },
                        ],

                    },
                    {
                        title: "Informasi Kelas",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Kelas",
                                value: data?.class?.class_name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Jenjang/Kelas",
                                value: data?.class?.class_grade,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Program Studi",
                                value: data?.class?.program_study,
                                col: 1,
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
            title="Detail Wali Kelas"
            description={`Detail informasi Wali Kelas ${classes?.class?.class_name ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}