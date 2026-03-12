"use client";
import React from "react";
import Image from "next/image";

import Santri from "@/public/images/home/procedure-page/santri.png"
import AkreditasiAImage from "@/public/images/home/akreditasi-a.png"
import Step1 from "@/public/images/home/procedure-page/step-1.png"
import Step2 from "@/public/images/home/procedure-page/step-2.png"
import Step3 from "@/public/images/home/procedure-page/step-3.png"
import Step4 from "@/public/images/home/procedure-page/step-4.png"
import Step5 from "@/public/images/home/procedure-page/step-5.png"

const ProcedurePage = () => {
    const steps = [
        {
            id: 1,
            color: "#24377e",
            text: "Calon Santri mendaftar secara online atau offline dengan mengisi syarat berkas yang telah ditentukan",
            icon: Step1,
        },
        {
            id: 2,
            color: "#70c9f1",
            text: "Calon Santri melakukan pembayaran biaya pendaftaran sesuai instruksi yang diberikan",
            icon: Step2,
        },
        {
            id: 3,
            color: "#fcbd10",
            text: "Calon Santri menyerahkan bukti pembayaran dan kelengkapan dokumen",
            icon: Step3,
        },
        {
            id: 4,
            color: "#f2579e",
            text: "Panitia melakukan verifikasi data dan dokumen calon Santri",
            icon: Step4,
        },
        {
            id: 5,
            color: "#52b349",
            text: "Calon Santri mengikuti seleksi pada tanggal yang telah ditentukan",
            icon: Step5,
        },
    ];

    return (
        <>
            <div className="min-h-fit w-full flex flex-col">
                {/* Header */}
                <div className="w-full flex flex-col items-center gap-4 pt-10 text-center px-4">
                    <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">
                        Prosedur
                    </h1>
                    <h2>
                        Home / Prosedur
                    </h2>
                </div>

                {/* Main Content */}
                <div className="w-full flex flex-col items-center px-5 py-10">
                    {/* Hero Section */}
                    <div className="flex flex-col w-full max-w-[1312px] items-center gap-8 px-4 sm:px-6 md:px-8 lg:px-[50px] py-8 sm:py-10 md:py-12 bg-green-500 rounded-t-[20px] sm:rounded-t-[30px]">
                        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-10">
                            {/* Text */}
                            <div className="flex flex-col md:gap-4 text-center md:text-left max-w-xl">
                                <p className="text-white text-base sm:text-lg md:text-xl">Tentang</p>
                                <h1 className="text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[64px] leading-tight">
                                    Alur Pendaftaran
                                </h1>
                                <p className="text-white text-base sm:text-lg md:text-xl">
                                    Santri Baru Tahun Ajaran 2025 - 2026
                                </p>
                            </div>

                            {/* Image */}
                            <div className="relative w-[180px] aspect-square sm:w-[220px] md:w-[280px] lg:w-[373px]">
                                <div className="absolute inset-0 bg-[#efefef] rounded-full border-[8px] md:border-[10px] border-[#1f1f1f] overflow-hidden">
                                    <Image

                                        className="object-cover"
                                        alt="Santri"
                                        src={Santri}
                                        fill
                                    />
                                </div>
                            </div>
                        </div>


                        {/* === Gelombang 1 === */}
                        <div className="w-full flex flex-col items-start gap-5">
                            <h2 className="text-white font-bold text-xl sm:text-2xl md:text-3xl leading-tight">
                                Gelombang 1
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-[30px] w-full">
                                <div className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-[15px] border border-[#e3e6ea]">
                                    <div className="relative w-[55px] h-[55px] sm:w-[65px] sm:h-[65px] md:w-[75px] md:h-[75px] flex items-center justify-center bg-[#9fffc2] rounded-full overflow-hidden">
                                        <Image className="object-contain p-2" alt="Biaya" src={AkreditasiAImage} fill />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-green-500 font-semibold text-sm sm:text-base">
                                            BIAYA PENDAFTARAN
                                        </p>
                                        <p className="font-semibold text-lg sm:text-xl lg:text-2xl text-black">
                                            RP 250.000
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-[15px] border border-[#e3e6ea]">
                                    <div className="relative w-[55px] h-[55px] sm:w-[65px] sm:h-[65px] md:w-[75px] md:h-[75px] flex items-center justify-center bg-[#9fffc2] rounded-full overflow-hidden">
                                        <Image className="object-contain p-2" alt="Pendaftaran" src={AkreditasiAImage} fill />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-green-500 font-semibold text-sm sm:text-base">
                                            PENDAFTARAN
                                        </p>
                                        <p className="font-semibold text-base lg:text-lg text-black">
                                            01 November 2025 - 04 Januari 2026
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-[15px] border border-[#e3e6ea]">
                                    <p className="text-green-500 font-semibold text-sm sm:text-base">SELEKSI</p>
                                    <p className="font-semibold text-lg sm:text-xl lg:text-2xl text-black">
                                        11 Januari 2026
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* === Gelombang 2 === */}
                        <div className="w-full flex flex-col items-start gap-5">
                            <h2 className="text-white font-bold text-xl sm:text-2xl md:text-3xl leading-tight">
                                Gelombang 2
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-[30px] w-full">
                                <div className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-[15px] border border-[#e3e6ea]">
                                    <div className="relative w-[55px] h-[55px] sm:w-[65px] sm:h-[65px] md:w-[75px] md:h-[75px] flex items-center justify-center bg-[#9fffc2] rounded-full overflow-hidden">
                                        <Image className="object-contain p-2" alt="Biaya" src={AkreditasiAImage} fill />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-green-500 font-semibold text-sm sm:text-base">
                                            BIAYA PENDAFTARAN
                                        </p>
                                        <p className="font-semibold text-lg sm:text-xl lg:text-2xl text-black">
                                            RP 250.000
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-[15px] border border-[#e3e6ea]">
                                    <div className="relative w-[55px] h-[55px] sm:w-[65px] sm:h-[65px] md:w-[75px] md:h-[75px] flex items-center justify-center bg-[#9fffc2] rounded-full overflow-hidden">
                                        <Image className="object-contain p-2" alt="Pendaftaran" src={AkreditasiAImage} fill />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-green-500 font-semibold text-sm sm:text-base">
                                            PENDAFTARAN
                                        </p>
                                        <p className="font-semibold text-base lg:text-lg text-black">
                                            05 Januari 2026 - 03 Mei 2026
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-[15px] border border-[#e3e6ea]">
                                    <p className="text-green-500 font-semibold text-sm sm:text-base">SELEKSI</p>
                                    <p className="font-semibold text-lg sm:text-xl lg:text-2xl text-black">
                                        10 Mei 2026
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Timeline */}
                    <div className="flex flex-col gap-10 sm:gap-12 px-6 sm:px-8 md:px-10 lg:px-[50px] py-8 md:py-10 bg-white w-full max-w-[1312px] relative">
                        {steps.map((step, idx) => (
                            <div key={step.id} className="flex gap-4 sm:gap-5 lg:gap-8 relative">
                                {/* Number + Line */}
                                <div className="relative flex flex-col items-center ">
                                    <div
                                        className="w-[55px] h-[55px] flex items-center justify-center rounded-full z-10"
                                        style={{ backgroundColor: step.color }}
                                    >
                                        <span className="text-white font-semibold text-base sm:text-lg md:text-xl">
                                            {step.id}
                                        </span>
                                    </div>
                                    {idx < steps.length - 1 && (
                                        <div
                                            className="absolute top-[55px] left-1/2 -translate-x-1/2 w-[3px] sm:w-[5px] h-[calc(100%+40px)]"
                                            style={{ backgroundColor: step.color }}
                                        />
                                    )}
                                </div>

                                {/* Card */}
                                <div className="flex flex-1 flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 bg-gray-100 rounded-[10px] text-center sm:text-left">
                                    <div className="relative w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] md:w-[70px] md:h-[70px] flex-shrink-0">
                                        <Image
                                            className="object-contain"
                                            alt={`Step ${step.id}`}
                                            src={step.icon}
                                            fill
                                        />
                                    </div>
                                    <p className="text-sm sm:text-base md:text-lg text-black leading-relaxed">
                                        {step.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );
};

export default ProcedurePage;
