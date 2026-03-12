"use client";
import React, { useEffect, useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { showToast } from "@/components/customize/toast";
import { useLoadingStore } from "@/store";
import ToolTipButton from "@/components/customize/tooltip-button";
// import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
} from "@/components/ui/pagination";

import InputModalRoom from "./modal/input-room";
import StudentListsRoom from "./modal/view-students";
import StudentDetailRoom from "./modal/detail-student";
import RoomStudentsGrid from "./student-list";

import Schools from "@api/schools";

const Rooms = ({ dormitoryId }) => {
    const [dormitory, setDormitory] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(8);
    const { setLoading } = useLoadingStore();

    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [viewStudentModal, setViewStudentModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [viewStudentDetailModal, setViewStudentDetailModal] = useState(false);

    const fetchDormitoryDetail = async () => {
        try {
            setLoading(true);
            const response = await Schools.dormitory.detail(dormitoryId);
            if (response?.success) {
                setDormitory(response.data);
                setRooms(response.data.dormitory_rooms || []);
            } else {
                showToast("error", "Gagal memuat data asrama");
            }
        } catch (err) {
            console.error("Error fetching dormitory detail:", err);
            showToast("error", "Terjadi kesalahan saat memuat data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (dormitoryId) fetchDormitoryDetail();
    }, [dormitoryId]);

    // === FILTER DAN PAGINATION ===
    const filteredRooms = useMemo(() => {
        return rooms.filter((room) =>
            room.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [rooms, search]);

    const totalPages = Math.ceil(filteredRooms.length / perPage);
    const paginatedRooms = useMemo(() => {
        const start = (page - 1) * perPage;
        return filteredRooms.slice(start, start + perPage);
    }, [filteredRooms, page, perPage]);

    // === HANDLER ===
    const onCloseModal = () => {
        setModalOpen(false);
        setSelectedRow(null);
    };

    const onEdit = (room) => {
        setSelectedRow(room);
        setModalOpen(true);
        setIsEdit(true);
    };

    const handleViewStudents = (room) => {
        setSelectedRoom(room);
        setViewStudentModal(true);
    };

    return (
        <>
            <Card className="mt-6">
                <CardHeader className="flex-row items-center mb-4 px-6">
                    <CardTitle className="flex-1">
                        Kamar {dormitory?.name}
                    </CardTitle>
                    <Button
                        onClick={() => {
                            setModalOpen(true);
                            setIsEdit(false);
                        }}
                    >
                        <Icon icon="mdi:plus" className="mr-2" /> Tambah Kamar
                    </Button>
                </CardHeader>

                <CardContent>
                    <div className="space-y-4 pb-2">
                        {/* SEARCH */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                            <div className="relative w-full sm:max-w-sm">
                                <Icon
                                    icon="mdi:magnify"
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    placeholder="Cari kamar..."
                                    value={search}
                                    onChange={(e) => {
                                        setPage(1); // reset pagination
                                        setSearch(e.target.value);
                                    }}
                                    className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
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
                    </div>
                </CardContent>
            </Card>

            {/* List Rooms */}
            <div className="flex flex-col min-h-[65vh] py-5">
                <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {paginatedRooms.map((room) => (
                            <div
                                key={room.id}
                                className="border rounded-xl p-4 hover:shadow-lg transition-all bg-white shadow-md flex flex-col justify-start"
                            >
                                <div className="flex justify-between items-start mb-3 border-b border-border pb-2">
                                    <div>
                                        <h4 className="font-semibold text-lg">{room.name}</h4>
                                        <p className="text-sm text-gray-500">
                                            Jumlah siswa: {room.dormitory_room_students?.length || 0}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <ToolTipButton
                                            text="Edit Kamar"
                                            onClick={() => onEdit(room)}
                                            variant="outline"
                                            color="warning"
                                            icon="mingcute:edit-2-line"
                                        />
                                        <ToolTipButton
                                            text="Tambah Siswa"
                                            onClick={() => handleViewStudents(room)}
                                            variant="outline"
                                            color="primary"
                                            icon="mdi:account-multiple-plus"
                                        />
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col">
                                    {room.dormitory_room_students?.length > 0 ? (
                                        <RoomStudentsGrid
                                            students={room.dormitory_room_students}
                                            onSelectStudent={(student) => {
                                                setSelectedStudent(student);
                                                setViewStudentDetailModal(true);
                                            }}
                                        />
                                    ) : (
                                        <div className="flex-1 flex items-center justify-center text-sm text-gray-400 italic mt-3">
                                            Belum ada siswa di kamar ini.
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {paginatedRooms.length === 0 && (
                            <p className="text-gray-500 italic col-span-full text-center py-6">
                                Tidak ada kamar ditemukan.
                            </p>
                        )}
                    </div>
                </div>

                {filteredRooms.length > 0 && (
                    <div className="mt-auto pt-5 flex justify-center">
                        <Pagination>
                            <PaginationContent className="flex gap-1">
                                {/* Previous */}
                                <PaginationItem>
                                    <PaginationPrevious
                                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                                        className={`bg-white border border-primary text-primary hover:bg-primary hover:text-white transition-colors px-3 py-2 rounded-lg ${page === 1 ? "pointer-events-none opacity-50" : ""
                                            }`}
                                    />
                                </PaginationItem>

                                {/* Page numbers */}
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                                    <PaginationItem key={num}>
                                        <PaginationLink
                                            onClick={() => setPage(num)}
                                            isActive={page === num}
                                            className={`bg-white border border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-lg px-3 py-2 ${page === num
                                                ? "bg-primary text-white hover:bg-primary-500"
                                                : ""
                                                }`}
                                        >
                                            {num}
                                        </PaginationLink>
                                    </PaginationItem>
                                ))}

                                {/* Next */}
                                <PaginationItem>
                                    <PaginationNext
                                        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                                        className={`bg-white border border-primary text-primary hover:bg-primary hover:text-white transition-colors px-3 py-2 rounded-lg ${page === totalPages
                                            ? "pointer-events-none opacity-50"
                                            : ""
                                            }`}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                )}
            </div>


            {/* MODALS */}
            <InputModalRoom
                isOpen={modalOpen}
                isEdit={isEdit}
                onClose={onCloseModal}
                data={selectedRow}
                dormitoryId={dormitoryId}
                onSuccess={fetchDormitoryDetail}
            />
            <StudentListsRoom
                isOpen={viewStudentModal}
                onClose={() => setViewStudentModal(false)}
                room={selectedRoom}
            />
            <StudentDetailRoom
                isOpen={viewStudentDetailModal}
                onClose={() => setViewStudentDetailModal(false)}
                student={selectedStudent}
            />
        </>
    );
};

export default Rooms;
