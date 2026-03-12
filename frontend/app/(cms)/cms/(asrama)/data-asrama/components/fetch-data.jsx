"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";
import Schools from "@api/schools.js";

export default function FetchDataContainer({ dormitoryId, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [dormitory, setDormitory] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!dormitoryId) return;
        setLoading(true)

        try {
            const res = await Schools.dormitory.detail(dormitoryId);
            const data = res?.data;

            setDormitory(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Asrama",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Asrama",
                                value: data?.name,
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Unit Asrama",
                                value: data?.dormitory_unit?.name,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Guru Asrama",
                                value: data?.dormitory_teacher?.full_name,
                                col: 2,
                            },
                        ],
                    },
                    {
                        title: `Kelas di ${data?.name || "-"}`,
                        rows: (data?.dormitory_rooms || []).map((room, idx) => ({
                            type: "input",
                            value: room.name,
                            col: 1,
                        })),
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch asrama detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Asrama"
            description={`Detail informasi Asrama ${dormitory?.name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}