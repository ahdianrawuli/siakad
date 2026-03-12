"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { useLoadingStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [extracurricular, setExtracurriculars] = useState({});
    const { setLoading } = useLoadingStore();

    const [fileUrl, setFileUrl] = useState("");
    const [fileType, setFileType] = useState("");
    const [isViewerOpen, setIsViewerOpen] = useState(false);

    const openFileViewer = (url) => {
        const type = /\.(jpeg|jpg|png|gif|webp)$/i.test(url)
            ? "image"
            : /\.pdf$/i.test(url)
                ? "pdf"
                : "other";

        setFileType(type);
        setFileUrl(url);
        setIsViewerOpen(true);
    };


    const fetchData = async () => {
        if (!detail) return;
        setLoading(true)

        try {
            const data = detail;
            setExtracurriculars(data)

            const mappedDetail = {
                group: [
                    {
                        title: "Informasi Ekstrakulikuler",
                        rows: [
                            {
                                type: "input",
                                label: "Nama Ekstrakulikuler",
                                value: data?.name,
                                col: 1,
                            },
                            {
                                type: "input",
                                label: "Urutan",
                                value: data?.order,
                                col: 2,
                            },
                            {
                                type: "input",
                                label: "Jumlah Siswa",
                                value: data?._count?.studentExtracurriculars,
                                col: 2,
                            },
                            {
                                type: "textarea",
                                label: "Deskripsi",
                                value: data?.description,
                                col: 1,
                                rows: 3,
                            },
                            {
                                type: "input",
                                label: "Status",
                                value: data?.status ? "Aktif" : "Nonaktif",
                                col: 1,
                            },
                            {
                                type: "flextext",
                                label: "Gambar Ekstrakulikuler",
                                value: data?.images ?
                                    (
                                        <Button
                                            size="md"
                                            color="info"
                                            variant="outline"
                                            onClick={() => openFileViewer(data.images)}
                                            className="px-3 py-2 border rounded-md text-blue-600 hover:bg-blue-100"
                                        >
                                            <Icon icon="hugeicons:file-view" className="mr-2 h-4 w-4" /> View File
                                        </Button>
                                    ) : (
                                        <span>-</span>
                                    ),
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
        <>
            <ViewDetail
                variant={variant}
                title="Detail Ekstrakulikuler"
                description={`Detail informasi Ekstrakulikuler ${extracurricular?.name}`}
                detailView={detailView ?? { group: [] }}
                onOpen={fetchData}
                trigger="button"
            />

            {
                isViewerOpen && (
                    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[99992]">
                        <div className="relative bg-white rounded-md p-3 max-w-[90vw] max-h-[90vh] overflow-auto">
                            {fileType === "image" ? (
                                <img src={fileUrl} className="max-h-[85vh] mx-auto" />
                            ) : (
                                <iframe
                                    src={fileUrl}
                                    className="w-[80vw] h-[80vh] border rounded"
                                />
                            )}

                            <Button
                                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded"
                                onClick={() => setIsViewerOpen(false)}
                            >
                                <Icon icon="typcn:times-outline" className="w-6 h-6" />
                            </Button>
                        </div>
                    </div>
                )
            }
        </>
    );
}