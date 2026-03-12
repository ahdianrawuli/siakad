"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";
import Image from "next/image";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [facility, setFacility] = useState({});
    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        if (!detail) return;
        setLoading(true);

        try {
            const data = detail;
            setFacility(data);

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Sarana dan Prasarana",
                        rows: [
                            {
                                type: "input",
                                label: "Nama",
                                value: data?.name,
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Deskripsi",
                                value: data?.description,
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Jumlah",
                                value: data?.order,
                                col: 1,
                            },
                            {
                                type: "custom",
                                label: "Gambar",
                                value: data?.image ? (
                                    <Image
                                        src={data.image}
                                        alt={data.name}
                                        width={200}
                                        height={120}
                                        className="rounded-md border"
                                    />
                                ) : (
                                    <span>-</span>
                                ),
                                col: 1,
                            },
                        ],
                    },
                ],
            };

            setDetailView(mappedDetail);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch facility detail", err);
            setLoading(false);
        }
    };

    return (
        <ViewDetail
            variant={variant}
            title="Detail Sarana dan Prasarana"
            description={`Detail informasi ${facility?.name}`}
            detailView={detailView ?? { group: [] }}
            onOpen={fetchData}
            trigger="button"
        />
    );
}
