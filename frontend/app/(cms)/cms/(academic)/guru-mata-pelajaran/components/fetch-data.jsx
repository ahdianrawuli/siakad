"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [teacher, setTeacher] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setTeacher(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Guru Mata Pelajaran",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Guru",
                                value: data?.fullName,
                                col: 2,
                            },
                        ],

                    },
                    {
                        title: "Mata Pelajaran dan Kelas",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Mata Pelajaran",
                                value: data?.subjects,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Jenjang/Kelas",
                                value: data?.grade,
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
            title="Detail Guru Mata Pelajaran"
            description={`Detail informasi Guru Mata Pelajaran ${teacher?.class?.class_name ?? ""}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}