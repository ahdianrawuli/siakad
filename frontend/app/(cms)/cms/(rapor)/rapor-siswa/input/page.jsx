"use client";
import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import FormFilterReport from "./components/form-filter-report";
import ReportTable from "./components/report-table";
import { Button } from "@/components/ui/button";

import { useLoadingStore } from "@/store";
import { showToast } from "@/components/customize/toast";
import { userAuthStore } from "@/store/auth.store";

import Students from "@api/students";
import Curriculum from "@/app/api/curriculum.js";

export default function ReportInputPage() {
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(50);
    const [subjectList, setSubjectList] = useState([]);

    const user = userAuthStore((state) => state.user);

    const [formData, setFormData] = useState({
        class: "",
        subject: "",
        reportGroup: "",
        gradeGroup: "",
    });

    const [students, setStudents] = useState([]);
    const { setLoading } = useLoadingStore();

    // ✅ Fetch list siswa dari API
    useEffect(() => {
        if (!formData.class) {
            setStudents([]);
            return;
        }

        const fetchStudents = async () => {
            setLoading(true);
            try {
                const result = await Students.classes.lists({
                    class_id: formData.class,
                    page: page + 1,
                    limit: pageSize,
                });

                const items = result?.data?.item || [];

                const mappedStudents = items.map((student) => ({
                    id: student.id,
                    nis: student.nisn || student.student_nisn || "-",
                    name: student.name || student.student_name || "Tanpa Nama",
                    grade: "",
                    predicate: "",
                    description: "",
                }));

                setStudents(mappedStudents);
            } catch (error) {
                console.error("Gagal memuat data siswa:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, [formData.class, page, pageSize]);

    const handleStudentChange = (nis, field, value) => {
        setStudents((prev) =>
            prev.map((student) =>
                student.nis === nis
                    ? { ...student, [field]: value }
                    : student
            )
        );
    };

    const validateForm = () => {
        if (!formData.class) {
            showToast("error", "Kelas belum dipilih.");
            return false;
        }
        if (!formData.subject) {
            showToast("error", "Mata pelajaran belum dipilih.");
            return false;
        }
        if (!formData.reportGroup) {
            showToast("error", "Kelompok rapor belum dipilih.");
            return false;
        }
        if (!formData.gradeGroup) {
            showToast("error", "Kelompok nilai belum dipilih.");
            return false;
        }

        for (const s of students) {
            if (!s.grade) {
                showToast("error", `Nilai belum diisi untuk siswa ${s.name}`);
                return false;
            }
            if (!s.predicate) {
                showToast("error", `Predikat belum diisi untuk siswa ${s.name}`);
                return false;
            }
            if (!s.description || s.description.trim() === "") {
                showToast("error", `Deskripsi belum diisi untuk siswa ${s.name}`);
                return false;
            }
        }

        return true;
    };


    const handleSaveAll = async (e) => {
        e.preventDefault();

        try {
            const isValid = validateForm();
            if (!isValid) {
                showToast("error", "Form tidak valid. Mohon periksa input.");
                return;
            }

            setLoading(true);

            const selectedSubject = subjectList.find(
                (s) => s.id === formData.subject
            );

            if (!selectedSubject) {
                showToast("error", "Mata pelajaran tidak ditemukan.");
                return;
            }

            for (const student of students) {
                const payload = {
                    userId: student.id,
                    classId: formData.class,
                    subjectCode: selectedSubject.subjectCode,
                    subjectDescription: selectedSubject.subjectDesc,
                    reportGroup: formData.reportGroup,
                    gradeGroup: formData.gradeGroup,
                    subjectGrade: student.grade,
                    subjectPredicate: student.predicate,
                    gradeDescription: student.description,
                    createdBy: user?.user_id || "SYSTEM",
                };

                const res = await Curriculum.reportCard.save(payload);

                if (!res.success) {
                    showToast("error", `Gagal menyimpan nilai ${student.name}`);
                    return;
                }
            }

            showToast("success", "Semua nilai berhasil disimpan!");

            setTimeout(() => window.location.reload(), 500);

        } catch (error) {
            console.error(error);
            showToast("error", "Terjadi kesalahan internal.");
        }
    };

    return (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle className="text-xl font-medium">Input Nilai Siswa</CardTitle>
            </CardHeader>
            <CardContent>
                <FormFilterReport formData={formData} setFormData={setFormData} setSubjectListParent={setSubjectList}
                />
                {!formData.class ? (
                    <div className="mt-4 p-4 text-center text-gray-600 border rounded">
                        Silakan pilih kelas terlebih dahulu
                    </div>
                ) : (
                    <>
                        <ReportTable students={students} onChange={handleStudentChange} />
                        <div className="mt-4 flex justify-end">
                            <Button onClick={handleSaveAll}>Simpan Semua Nilai</Button>
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}
