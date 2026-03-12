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
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
} from "@/components/ui/pagination";
import InputStudentModal from "./modal/input-student";
import Students from "@api/students";
import Classes from "@api/classes";

const StudentCard = ({ classId }) => {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(12);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const { setLoading } = useLoadingStore();
    const [modalOpen, setModalOpen] = useState(false);
    const [classes, setClass] = useState(null);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const result = await Students.classes.lists({
                page,
                limit: perPage,
                search,
                class_id: classId,
            });

            const items = result?.data?.item || [];
            const meta = result?.data?.meta || {};

            setStudents(items);
            setTotal(meta.total_items || 0);
            setTotalPages(meta.total_page || 1);
        } catch (error) {
            console.error("Error fetching students:", error);
            showToast("error", "Gagal memuat data siswa");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, [classId, page, perPage, search]);

    const fetchClassDetail = async () => {
        try {
            setLoading(true);
            const response = await Classes.detailClass(classId);
            if (response?.success) {
                setClass(response.data);
            } else {
                showToast("error", "Gagal memuat data kelas");
            }
        } catch (err) {
            console.error("Error fetching class detail:", err);
            showToast("error", "Terjadi kesalahan saat memuat data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (classId) fetchClassDetail();
    }, [classId]);

    return (
        <>
            <Card className="mt-6">
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Daftar Siswa Kelas {classes?.class_name} </CardTitle>
                        <CardDescription>Jumlah Siswa: {total}</CardDescription>
                    </div>
                    <Button onClick={() => setModalOpen(true)}>
                        <Icon icon="mdi:plus" className="mr-2" /> Tambah Siswa
                    </Button>
                </CardHeader>

                <CardContent>
                    <div className="flex items-center gap-3">
                        <div className="relative w-full max-w-sm">
                            <Icon
                                icon="mdi:magnify"
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                placeholder="Cari siswa..."
                                value={search}
                                onChange={(e) => {
                                    setPage(1);
                                    setSearch(e.target.value);
                                }}
                                className="w-full pl-10 pr-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            {search && (
                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setPage(1);
                                    }}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <Icon icon="mdi:close-circle" />
                                </button>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* GRID SISWA */}
            <div className="flex flex-col min-h-[70vh] py-5">
                <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                        {students.map((student) => (
                            <div
                                key={student.id}
                                className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-lg transition-all"
                            >
                                <div className="flex flex-col items-center text-center">
                                    <img
                                        src={
                                            student.photo ||
                                            "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg"
                                        }
                                        alt={student.name}
                                        className="w-20 h-20 rounded-full object-cover border mb-3"
                                    />
                                    <h4 className="font-semibold text-lg">{student.name}</h4>
                                    <p className="text-sm text-gray-500 mt-1">
                                        NISN: {student.nisn || "-"}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {students.length === 0 && (
                            <p className="text-gray-500 italic col-span-full text-center py-6">
                                Tidak ada siswa ditemukan.
                            </p>
                        )}
                    </div>
                </div>

                {/* FOOTER */}
                {total > 0 && (
                    <Card className="mt-8">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4">

                            {/* Info total */}
                            <div className="text-sm text-gray-600 text-center sm:text-left">
                                Menampilkan{" "}
                                <span className="font-semibold">{students.length}</span> dari{" "}
                                <span className="font-semibold">{total}</span> siswa — Halaman{" "}
                                <span className="font-semibold">{page}</span> dari{" "}
                                <span className="font-semibold">{totalPages}</span>
                            </div>

                            {/* Pagination */}
                            <Pagination>
                                <PaginationContent className="flex gap-1">
                                    <PaginationItem>
                                        <PaginationPrevious
                                            onClick={() => setPage((p) => Math.max(p - 1, 1))}
                                            className={`px-3 py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-white ${page === 1 ? "opacity-50 pointer-events-none" : ""
                                                }`}
                                        />
                                    </PaginationItem>

                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                                        (num) => (
                                            <PaginationItem key={num}>
                                                <PaginationLink
                                                    onClick={() => setPage(num)}
                                                    isActive={page === num}
                                                    className={`px-3 py-2 border border-primay rounded-md ${page === num
                                                        ? "bg-primary text-white"
                                                        : "text-primary hover:bg-primary hover:text-white"
                                                        }`}
                                                >
                                                    {num}
                                                </PaginationLink>
                                            </PaginationItem>
                                        )
                                    )}

                                    <PaginationItem>
                                        <PaginationNext
                                            onClick={() =>
                                                setPage((p) => Math.min(p + 1, totalPages))
                                            }
                                            className={`px-3 py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-white ${page === totalPages
                                                ? "opacity-50 pointer-events-none"
                                                : ""
                                                }`}
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>

                            {/* Limit per halaman */}
                            <div className="flex items-center gap-2">
                                <label htmlFor="perPage" className="text-sm text-gray-600">
                                    Tampilkan:
                                </label>
                                <select
                                    id="perPage"
                                    value={perPage}
                                    onChange={(e) => {
                                        setPage(1);
                                        setPerPage(Number(e.target.value));
                                    }}
                                    className="border border-gray-300 text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    {[12, 16, 20, 24, 28, 32].map((num) => (
                                        <option key={num} value={num}>
                                            {num}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>
                    </Card>
                )}

                {/* MODAL */}
                <InputStudentModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    classId={classId}
                    onSuccess={fetchStudents}
                    classes={classes}
                />
            </div>
        </>
    );
};

export default StudentCard;
