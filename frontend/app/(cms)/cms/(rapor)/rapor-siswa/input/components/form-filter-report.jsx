"use client";
import React, { useEffect, useState } from "react";
import Classes from "@api/classes";
import Curriculum from "@api/curriculum";

export default function FormFilterReport({ formData, setFormData, setSubjectListParent }) {
    const [classList, setClassList] = useState([]);
    const [subjectList, setSubjectList] = useState([]);
    const [loadingClass, setLoadingClass] = useState(false);
    const [loadingSubject, setLoadingSubject] = useState(false);

    const handleChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    // 🔹 Fetch daftar kelas
    useEffect(() => {
        const fetchClasses = async () => {
            setLoadingClass(true);
            try {
                const res = await Classes.listsClass({ page: 1, limit: 100 });
                const items = res?.data?.item || [];
                setClassList(items);
            } catch (err) {
                console.error("Gagal memuat kelas:", err);
                setClassList([]);
            } finally {
                setLoadingClass(false);
            }
        };

        fetchClasses();
    }, []);

    // 🔹 Fetch daftar mata pelajaran (curriculum)
    useEffect(() => {
        const fetchSubjects = async () => {
            setLoadingSubject(true);
            try {
                const res = await Curriculum.subject.lists();
                const items = res?.data || [];
                setSubjectList(items);
                setSubjectListParent(items);
            } catch (err) {
                console.error("Gagal memuat mata pelajaran:", err);
                setSubjectList([]);
                setSubjectListParent([]);
            } finally {
                setLoadingSubject(false);
            }
        };

        fetchSubjects();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Kelas */}
            <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Kelas</label>
                <select
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.class}
                    onChange={(e) => handleChange("class", e.target.value)}
                    disabled={loadingClass}
                >
                    <option value="">
                        {loadingClass ? "Memuat kelas..." : "Pilih Kelas"}
                    </option>
                    {classList.map((kelas) => (
                        <option key={kelas.id} value={kelas.id}>
                            {kelas.class_name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Mata Pelajaran */}
            <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Mata Pelajaran</label>
                <select
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    disabled={loadingSubject}
                >
                    <option value="">
                        {loadingSubject ? "Memuat mata pelajaran..." : "Pilih Mata Pelajaran"}
                    </option>
                    {subjectList.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                            {subject.subjectDesc}
                        </option>
                    ))}
                </select>
            </div>

            {/* Kelompok Rapor */}
            <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Kelompok Rapor</label>
                <select
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.reportGroup}
                    onChange={(e) => handleChange("reportGroup", e.target.value)}
                >
                    <option value="">Pilih Kelompok Rapor</option>
                    <option value="Kelompok A (Umum)">Kelompok A (Umum)</option>
                    <option value="Kelompok B (Umum)">Kelompok B (Umum)</option>
                    <option value="Kelompok C (Peminatan)">Kelompok C (Peminatan)</option>
                    <option value="Pilihan Lintas Minat dan/Atau Pendalaman Minat">Pilihan Lintas Minat dan/Atau Pendalaman Minat</option>
                    <option value="Kelompok D (Muatan Lokal)">Kelompok D (Muatan Lokal)</option>
                </select>
            </div>

            {/* Jenis Penilaian */}
            <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Jenis Penilaian</label>
                <select
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.gradeGroup}
                    onChange={(e) => handleChange("gradeGroup", e.target.value)}
                >
                    <option value="">Pilih Jenis Penilaian</option>
                    <option value="Pengetahuan">Pengetahuan</option>
                    <option value="Keterampilan">Keterampilan</option>
                </select>
            </div>
        </div>
    );
}
