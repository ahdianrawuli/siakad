"use client"
import { useState } from "react";
import ViewDetail from "@/components/customize/modal/view";
import { formatDate, ucwords } from "@/lib/utils";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import enums from "@/lib/constant/enum"

export default function FetchDataContainer({ detail, variant }) {
    const [detailView, setDetailView] = useState(null);
    const [achievements, setAchievements] = useState({})

    const [fileUrl, setFileUrl] = useState("");
    const [fileType, setFileType] = useState("");
    const [isViewerOpen, setIsViewerOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [zoom, setZoom] = useState(1);

    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
    const handleReset = () => setZoom(1);


    const openFileViewer = (url) => {
        const fileType = (() => {
            if (/\.(jpeg|jpg|png|gif|png|webp)$/i.test(url)) return "image";
            if (/\.pdf$/i.test(url)) return "pdf";
            return "other";
        })();

        setFileType(fileType);
        setFileUrl(url);
        setIsViewerOpen(true);
        setTimeout(() => setIsVisible(true), 50);
    };

    const closeViewer = () => {
        setIsVisible(false);
        setTimeout(() => {
            setIsViewerOpen(false);
            setZoom(1);
        }, 200);
    };

    const fetchData = async () => {
        if (!detail) return;

        try {
            const data = detail;

            setAchievements(data)

            const mappedDetail = {
                group: [
                    {
                        title: 'Data Santri',
                        rows: [
                            { type: "input", label: "Nama Lengkap", value: data?.student?.name, col: 2 },
                            { type: "input", label: "NISN", value: data?.student?.nisn, col: 2 },
                        ],
                    },
                    {
                        title: 'Data Prestasi',
                        rows: [
                            { type: "input", label: "Judul Prestasi", value: data?.title, col: 1 },
                            { type: "input", label: "Tanggal Prestasi", value: formatDate(data?.date), col: 2 },
                            { type: "input", label: "Bidang Prestasi", value: data?.field, col: 2 },
                            { type: "input", label: "Penyelenggara", value: data?.organizer, col: 2 },
                            { type: "input", label: "Peringkat", value: data?.rank, col: 2 },
                            { type: "textarea", label: "Deskripsi", value: data?.description, col: 1, rows: 3 },
                            {
                                type: "flextext",
                                label: "Dokumen",
                                value: data?.evidence ?
                                    (
                                        <Button
                                            size="md"
                                            color="info"
                                            variant="outline"
                                            onClick={() => openFileViewer(data.evidence)}
                                            className="px-3 py-2 border rounded-md text-blue-600 hover:bg-blue-100"
                                        >
                                            <Icon icon="hugeicons:file-view" className="mr-2 h-4 w-4" /> View File
                                        </Button>
                                    ) : (
                                        <span>-</span>
                                    ),
                                col: 2,
                            },
                        ]
                    },
                ],
            };

            setDetailView(mappedDetail);
        } catch (err) {
            console.error("Failed to fetch detail", err);
        }
    };

    return (
        <>

            <ViewDetail
                variant={variant}
                title={`Detail Prestasi Santri`}
                description={`Informasi prestasi santri ${achievements?.student?.name}`}
                detailView={detailView ?? { group: [] }}
                onOpen={fetchData}
                trigger="button"
            />

            {isViewerOpen && (
                <div className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99992] transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
                    <div className="relative flex flex-col items-center">
                        <div className="relative overflow-auto h-[90vh] max-w-[90vw] border rounded-md bg-black bg-opacity-100">
                            <div
                                style={{ transform: `scale(${zoom})`, transformOrigin: "center center", }}
                                className="transition-transform duration-300"
                            >
                                {fileType === "image" ? (
                                    <img
                                        src={fileUrl}
                                        alt="Fullscreen"
                                        className="mx-auto h-[90vh]"
                                    />
                                ) : (
                                    <iframe
                                        src={fileUrl}
                                        title="PDF Viewer"
                                        className="w-[90vw] h-[90vh] border rounded-md"
                                    />
                                )}
                            </div>
                        </div>

                        <Button
                            className="absolute top-4 right-4 w-8 h-8 text-white bg-red-500 rounded-full p-0.5 "
                            onClick={closeViewer}
                        >
                            <Icon icon="typcn:times-outline" className="w-6 h-6" />
                        </Button>
                    </div>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 ">
                        <Button size="sm" onClick={handleZoomOut}>
                            <Icon icon="icon-park-outline:zoom-out" className="w-5 h-5" />
                        </Button>
                        <Button size="sm" onClick={handleReset}>
                            <Icon icon="mdi:restore" className="w-5 h-5" />
                        </Button>
                        <Button size="sm" onClick={handleZoomIn}>
                            <Icon icon="icon-park-outline:zoom-in" className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            )}

        </>
    );
}