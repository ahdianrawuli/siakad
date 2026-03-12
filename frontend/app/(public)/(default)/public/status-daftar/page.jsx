"use client";
import React, { useEffect, useState, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum";
import { Icon } from "@iconify/react";
import AlertModal from "./components/modal/alert";
import { useLoadingStore } from "@/store";

import Students from "@api/students";

const StatusDaftarPage = () => {
    const [nisn, setNisn] = useState("");
    const [data, setData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState();

    const [modalMessage, setModalMessage] = useState("");
    const { setLoading } = useLoadingStore();


    const handleCheck = async () => {
        if (!nisn.trim()) {
            setModalMessage("Silakan masukkan No. Registrasi atau NISN terlebih dahulu.");
            setModalType("warning");
            setShowModal(true);
            setData(null);
            return;
        }

        setLoading(true);
        try {
            const response = await Students.registration.checkStatus(nisn);


            if (response?.data) {
                const data = response.data;

                setData({
                    nama: data.name,
                    nomor: data.registrations.registration_number,
                    status: data.registrations.status || "Menunggu Verifikasi",
                    pesan: "Silakan hubungi pihak sekolah untuk info lebih lanjut.",
                });
            } else {
                setData(null);
                setModalMessage("Data pendaftar dengan nomor/NISN tersebut tidak ditemukan.");
                setModalType("error");
                setShowModal(true);

            }

        } catch (error) {
            console.error("Error saat cek NISN:", error);
            setData(null);
            setModalMessage("Terjadi kesalahan saat mengambil data. Silakan coba lagi nanti.");
            setModalType("error");
            setShowModal(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="min-h-fit w-full flex flex-col">
                {/* Header */}
                <div className="w-full flex flex-col items-center gap-4 pt-10 pb-12 text-center px-4">
                    <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">
                        Cek Status Daftar
                    </h1>
                    <h2>
                        Home / Status
                    </h2>
                </div>

                {/* Main Content */}
                <div className="flex justify-center px-4 pb-16">
                    <div className="w-full max-w-3xl flex flex-col items-center gap-6 p-6 sm:p-10 bg-white rounded-2xl border border-gray-200 shadow-md transition-all duration-300 ease-in-out">

                        {/* Judul */}
                        <div className="flex flex-col items-center gap-2 text-center">
                            <h3 className="font-bold text-gray-900 text-2xl sm:text-3xl">
                                Periksa Status Anda
                            </h3>
                            <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                                Masukkan nomor registrasi atau NISN Anda di bawah ini.
                            </p>
                        </div>

                        {/* Input + Button */}
                        <div className="flex flex-col sm:flex-row w-full max-w-xl items-stretch sm:items-center gap-3 sm:gap-4">
                            <div className="flex items-center gap-3 flex-1 px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 bg-gray-50 focus-within:ring-2 focus-within:ring-green-500">
                                <Icon
                                    icon="mingcute:idcard-fill"
                                    className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Masukkan No. Daftar / NISN"
                                    value={nisn}
                                    onChange={(e) => setNisn(e.target.value)}
                                    className="flex-1 outline-none bg-transparent text-gray-700 placeholder-gray-400 text-[12px] sm:text-base md:text-lg"
                                />
                            </div>

                            <Button
                                color="success"
                                onClick={handleCheck}
                                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-green-600 hover:bg-green-700 transition text-white font-semibold text-base sm:text-lg rounded-lg shadow-sm"
                            >
                                Cek
                            </Button>
                        </div>

                        {/* Hasil (ditampilkan hanya jika ada data) */}
                        {data && (
                            <div className="w-full max-w-xl p-4 sm:p-6 mt-4 bg-gray-50 rounded-lg border border-gray-200">
                                <h4 className="font-semibold text-base sm:text-lg text-gray-800 mb-4">
                                    Informasi Pendaftar
                                </h4>
                                <div className="space-y-3 text-gray-700 text-sm sm:text-base">
                                    <div>
                                        <p className="font-semibold">Nama Lengkap</p>
                                        {data.nama}
                                    </div>
                                    <div>
                                        <p className="font-semibold">Nomor Registrasi</p>
                                        {data.nomor}
                                    </div>
                                    <div>
                                        <p className="font-semibold">Status Pendaftaran</p>
                                        <Badge
                                            variant="badge"
                                            color={badges.registrations.status[data.status] || "secondary"}
                                            className="text-sm px-3 py-1 rounded-full"
                                        >
                                            {enums.status.registration[data.status] || data.status?.replace("_", " ") || "Menunggu Verifikasi"}
                                        </Badge>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Pesan</p>
                                        {data.pesan}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Modal */}
                <AlertModal
                    show={showModal}
                    onClose={() => setShowModal(false)}
                    message={modalMessage}
                    type={modalType}
                />
            </div>
        </>
    );
};

export default StatusDaftarPage;
