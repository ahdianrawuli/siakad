"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant, trigger = 'button' }) {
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
                        title: "Informasi Kelas",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Kelas",
                                value: data?.class_name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Jenjang/Kelas",
                                value: data?.class_grade,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Program Studi",
                                value: data?.program_study,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Jumlah Siswa",
                                value: data?.student_count,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Tahun Ajaran",
                                value: data?.academic_year,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Status",
                                value: data?.flag_active === true ? "Aktif" : "Nonaktif",
                                col: 2,
                            },
                        ],
                    },
                    {
                        title: "Wali Kelas",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Wali Kelas",
                                value: data?.homeroom_teacher?.full_name || "-",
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
            title={`Detail Kelas`}
            description={`Detail informasi Kelas ${classes?.class_name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger={trigger}
        />
    );
}