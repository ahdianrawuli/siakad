"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import Curriculum from "@api/curriculum";
import { ucwords } from "@/lib/utils"
import { useLoadingStore } from "@/store";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [subject, setSubject] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setSubject(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Mata Pelajaran",
                        rows: [
                            { type: "input", label: "Kode Mata Pelajaran", value: data?.subjectCode, col: 2 },
                            { type: "input", label: "Nama Mata Pelajaran", value: data?.subjectDesc, col: 2 },
                            { type: "input", label: "Kategori", value: data?.subjectCategory, col: 2 },
                            { type: "input", label: "Status", value: data?.flagActive ? "Aktif" : "Nonaktif", col: 2 },
                        ],
                    },
                    {
                        title: "Sumber Digital",
                        rows: [
                            { type: "input", label: "File URL", value: data?.subjectData?.digital?.url || "-", col: 1 },
                            { type: "input", label: "Tipe File", value: data?.subjectData?.digital?.type || "-", col: 2 },
                            { type: "input", label: "Durasi", value: data?.subjectData?.digital?.duration || "-", col: 2 },
                        ],
                    },
                    {
                        title: "Buku Teks",
                        rows: [
                            { type: "input", label: "Judul", value: data?.subjectData?.textbooks?.title || "-", col: 2 },
                            { type: "input", label: "Penulis", value: data?.subjectData?.textbooks?.author || "-", col: 2 },
                        ],
                    },
                    {
                        title: "Lainnya",
                        rows: [
                            { type: "input", label: "Durasi Sesi (menit)", value: data?.subjectData?.sessionDuration || "-", col: 1 },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch subject detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Mata Pelajaran"
            description={`Detail informasi Mata Pelajaran ${subject?.subjectDesc}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}