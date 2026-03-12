"use client";
import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { showToast } from "@/components/customize/toast";
import { useLoadingStore } from "@/store";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
} from "@/components/ui/pagination";
import InputStudentModal from "./modal/input-student";
import Schools from "@api/schools";

const StudentCard = ({ extracurricularId }) => {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(12);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const { setLoading } = useLoadingStore();
    const [modalOpen, setModalOpen] = useState(false);
    const [extracurricular, setExtracurricular] = useState(null);

    const fetchExtracurricularDetail = async () => {
        try {
            setLoading(true);
            const response = await Schools.extracurricular.detail(extracurricularId);

            if (response?.success) {
                setExtracurricular(response.data);
            } else {
                showToast("error", "Gagal memuat data ekstrakurikuler");
            }
        } catch (err) {
            console.error("Error fetching extracurricular detail:", err);
            showToast("error", "Terjadi kesalahan saat memuat data");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (extracurricularId) fetchExtracurricularDetail();
    }, [extracurricularId]);

    return (
        <>
            <Card className="mt-6">
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Daftar Siswa Ekstrakurikuler {extracurricular?.name} </CardTitle>
                        <CardDescription>Jumlah Siswa: {extracurricular?._count?.studentExtracurriculars}</CardDescription>
                    </div>
                    <Button onClick={() => setModalOpen(true)}>
                        <Icon icon="mdi:plus" className="mr-2" /> Tambah Siswa
                    </Button>
                </CardHeader>

                {/* <CardContent>
                    <DataTableToolbar
                        searchPlaceholder="Cari siswa..."
                        onSearch={setSearch}
                    />
                </CardContent> */}
            </Card>

            {/* GRID SISWA */}
            <div className="flex flex-col min-h-[70vh] py-5">
                <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                        {extracurricular?.studentExtracurriculars?.length > 0 ? (
                            extracurricular.studentExtracurriculars.map((student) => (
                                <div
                                    key={student.student_id}
                                    className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-lg transition-all"
                                >
                                    <div className="flex flex-col items-center text-center">
                                        <img
                                            src={
                                                student.photo ||
                                                "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg"
                                            }
                                            alt={student.student_name}
                                            className="w-20 h-20 rounded-full object-cover border mb-3"
                                        />

                                        <h4 className="font-semibold text-lg">{student.student_name}</h4>
                                        <p className="text-sm text-gray-500 mb-1">
                                            Kelas: {student.student_class || "-"}
                                        </p>
                                        <p className="text-sm text-gray-500 mt-1">
                                            NISN: {student.student_nisn || "-"}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 italic col-span-full text-center py-6">
                                Tidak ada siswa ditemukan.
                            </p>
                        )}
                    </div>
                </div>

                {/* MODAL */}
                <InputStudentModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    extracurricularId={extracurricularId}
                    extracurricular={extracurricular}
                />
            </div>
        </>
    );
};

export default StudentCard;
