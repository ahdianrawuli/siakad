import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";


const RoomStudentsGrid = ({ students, onSelectStudent }) => {
    const [page, setPage] = useState(1);
    const perPage = 6;

    const totalPages = Math.ceil(students.length / perPage);
    const startIndex = (page - 1) * perPage;
    const currentStudents = students.slice(startIndex, startIndex + perPage);

    return (
        <div className="flex flex-col">
            {/* Grid siswa */}
            <div className="grid grid-cols-2 gap-3 mt-3">
                {currentStudents.map((student, i) => (
                    <div
                        key={i}
                        onClick={() => onSelectStudent(student)}
                        className="flex flex-col items-center rounded-lg p-2 hover:bg-gray-50 transition-all cursor-pointer border"
                    >
                        <img
                            src={
                                student?.student_photo ||
                                "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg"
                            }
                            alt={student?.student_name || "Siswa"}
                            width={60}
                            height={60}
                            className="rounded-full object-cover"
                        />
                        <span className="mt-2 text-sm font-medium text-center">
                            {student?.student_name || "Nama Tidak Diketahui"}
                        </span>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-3">
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >
                        <Icon icon="mdi:chevron-left" />
                    </Button>
                    <span className="text-sm text-gray-600">
                        {page} / {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                    >
                        <Icon icon="mdi:chevron-right" />
                    </Button>
                </div>
            )}
        </div>
    );
};

export default RoomStudentsGrid
