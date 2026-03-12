"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [curriculum, setCurriculum] = useState({});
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
                        title: "Informasi Kurikulum",
                        rows: [
                            { type: "input", label: "Kode Kurikulum", value: data?.curriculumCode, col: 2 },
                            { type: "input", label: "Nama Kurikulum", value: data?.curriculumDesc, col: 2 },
                            { type: "input", label: "Jenjang/Kelas", value: data?.grade, col: 2 },
                            { type: "input", label: "Tahun Ajaran", value: data?.academicYear, col: 2 },
                            { type: "input", label: "Status", value: data?.flagActive ? "Aktif" : "Nonaktif", col: 2 },
                        ],
                    },
                    {
                        title: "Periode Kurikulum",
                        rows: [
                            { type: "input", label: "Tanggal Mulai", value: data?.curriculumConfig?.start, col: 2 },
                            { type: "input", label: "Tanggal Selesai", value: data?.curriculumConfig?.end, col: 2 },
                            { type: "input", label: "Total Kelas", value: data?.curriculumConfig?.totalClass, col: 2 },
                            { type: "input", label: "Pisah Gender", value: data?.curriculumConfig?.isSeparateGender ? "Ya" : "Tidak", col: 2 },
                        ]
                    },
                    {
                        title: "Mata Pelajaran",
                        rows: (data?.curriculumConfig?.subjects || []).map((subject, idx) => ({
                            type: "input",
                            label: `Mata Pelajaran ${idx + 1}`,
                            value: `${subject.code} (${subject.requiredHoursWeekly} jam/minggu)`,
                            col: 3
                        }))
                    }
                ]
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch curriculum detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Kurikulum"
            description={`Detail informasi kurikulum ${curriculum?.curriculumDesc}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}