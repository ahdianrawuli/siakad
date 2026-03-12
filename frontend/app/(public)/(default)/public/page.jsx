"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

import SliderImage from "@/public/images/home/slider-image.png"
import HomeImage1 from "@/public/images/home/home-image-1.png"
import HomeImage2 from "@/public/images/home/home-image-2.png"
import PatternImage from "@/public/images/home/pattern-image.png"
import AkreditasiAImage from "@/public/images/home/akreditasi-a.png"
import AkreditasiBImage from "@/public/images/home/akreditasi-b.png"
import LogoImage from "@/public/images/home/logo.png"
import { Button } from "@/components/ui/button"

const PublicPage = () => {
    return (
        <div className="flex flex-col">
            <div className="flex-1 min-h-[calc(100vh-410px)]">

                {/* HERO SECTION */}
                <div className="w-full lg:container mx-auto py-10 lg:py-8 md:py-6 md:px-6 lg:px-10">
                    <div className="relative w-full flex flex-col-reverse lg:flex-row md:flex-row items-center py-6 lg:py-4 md:py-2 gap-6">
                        <div className="flex-1 text-center sm:text-left">
                            <div className="text-lg 2xl:text-5xl xl:text-4xl lg:text-3xl md:text-3xl sm:text-xl font-semibold tracking-wide md:mb-3">
                                Selamat datang calon santri!
                            </div>
                            <div className="text-success text-base 2xl:text-xl xl:text-xl lg:text-lg md:text-lg sm:text-base font-semibold mb-5">
                                Pondok Pesantren Sumatera Thawalib Parabek
                            </div>
                            <div className="text-sm md:text-base font-normal max-w-xl mx-auto px-4 sm:px-0 lg:mx-0 mb-8">
                                Kini hadir sistem pendaftaran online yang mudah dan cepat, dapat
                                diakses dari mana saja. Inilah langkah awal menuju Generasi
                                Unggul! Klik "Daftar Sekarang" untuk bergabung!
                            </div>
                            {/* <Link href="/public/register">
                                <Button
                                    size="lg"
                                    variant="solid"
                                    color="success"
                                    className="cursor-pointer min-w-[120px] text-md md:text-base"
                                >
                                    Daftar Sekarang
                                </Button>
                            </Link> */}
                        </div>

                        <Image
                            className="w-full max-w-[200px] 2xl:max-w-[600px] xl:max-w-[500px] lg:max-w-[450px] md:max-w-[400px] sm:max-w-[300px] mx-auto"
                            alt="Slider Image"
                            src={SliderImage}
                        />
                    </div>
                </div>

                {/* QUOTE SECTION */}
                <div className="bg-success py-6 lg:py-10 md:py-8 md:px-6 lg:px-10">
                    <div className="w-full lg:container mx-auto flex flex-col lg:flex-row md:flex-row items-center justify-between px-8 gap-8">
                        <Image
                            className="w-[160px] sm:w-[225px] h-auto"
                            alt="Image Home 1"
                            src={HomeImage1}
                        />
                        <div className="flex flex-col gap-5 items-center text-white text-center">
                            <div className="text-lg 2xl:text-5xl xl:text-4xl lg:text-3xl md:text-2xl sm:text-xl text-center font-bold">
                                “Terpuji dalam tradisi, Terdepan dalam prestasi"
                            </div>
                            <div className="text-md xl:text-xl md:text-lg sm:text-base max-w-3xl">
                                114 Tahun sudah Pondok Pesantren Sumatera Thawalib Parabek
                                Bukittinggi Agam menjadi salah satu lembaga pendidikan Islam
                                unggulan yang ada di Indonesia.
                            </div>
                        </div>
                    </div>
                </div>

                {/* CORE VALUES */}
                <div className="bg-gray-100 relative overflow-hidden py-6 lg:py-10 md:py-8">
                    <Image
                        className="xl:h-[250px] lg:h-[200px] md:h-[150px] w-auto absolute lg:top-10 md:top-0 left-0 hidden md:block"
                        alt="Pattern Image"
                        src={PatternImage}
                    />
                    <div className="w-full lg:container relative mx-auto flex flex-col lg:flex-row md:flex-row items-center justify-between gap-2 lg:gap-10 relative z-[1] md:px-6 lg:px-10">
                        <div className="flex-1 text-center bg-gray-100 z-[1]">
                            <div className="font-bold text-2xl sm:text-3xl mb-4">
                                Core Values
                            </div>
                            <div className="text-md md:text-base text-justify px-4 md:px-0 sm:px-4 leading-relaxed">
                                "Dengan menjunjung tinggi nilai-nilai{" "}
                                <strong>
                                    Taqwa, Himmah, Ahlul Ilmi wal Ibada, Wara’, Amanah, Lein,
                                    Istiqamah, dan Birrun
                                </strong>
                                , kami berkomitmen untuk mewujudkan visi sebagai{" "}
                                <strong>
                                    Pusat Pendidikan Islam Unggulan yang Membangun Generasi Khairu
                                    Ummah
                                </strong>
                                . Kami percaya bahwa dengan menanamkan nilai-nilai luhur Islam
                                sejak dini, santri akan tumbuh menjadi pribadi yang unggul,
                                berakhlak mulia, dan mampu memberikan kontribusi positif bagi
                                masyarakat dan bangsa."
                            </div>
                        </div>
                        <Image
                            className="h-[200px] xl:h-[250px] lg:h-[200px] md:h-[150px] w-auto absolute left-10 xl:left-[8rem] lg:left-[7rem] md:left-[6rem] bottom-0 lg:bottom-[-1.5rem] md:bottom-[-3.5rem] rotate-90 z[-1] hidden md:block"
                            alt="Pattern Image"
                            src={PatternImage}
                        />
                        <Image
                            className="w-full max-w-[200px] lg:max-w-[350px] md:max-w-[300px] sm:max-w-[250px] mx-auto"
                            alt="Home Image 2"
                            src={HomeImage2}
                        />
                    </div>
                    <Image
                        className="h-[200px] xl:h-[250px] lg:h-[200px] md:h-[150px] w-auto absolute right-0 rotate-180 bottom-10 hidden md:block"
                        alt="Pattern Image"
                        src={PatternImage}
                    />
                </div>

                {/* PROGRAM PENDIDIKAN */}
                <div className="bg-gray-50 py-6 lg:py-10 md:py-8">
                    <div className="w-full lg:container mx-auto text-center md:px-6 lg:px-10">
                        <div className="text-red-600 font-semibold text-lg mb-3">UNIT</div>
                        <div className="font-bold text-2xl sm:text-3xl mb-4">
                            Program Pendidikan
                        </div>
                        <div className="max-w-4xl mx-auto px-2 md:px-0 text-md md:text-base mb-10">
                            Kami menawarkan jenjang pendidikan yang lengkap mulai dari Madrasah
                            Tsanawiyah (MTs), Madrasah Aliyah (MA), Pendidikan Diniyah Formal
                            Ulya (PDF), hingga Ma'had Aly. Dengan kurikulum yang terintegrasi,
                            santri akan memperoleh pengetahuan agama yang mendalam dan
                            keterampilan hidup yang relevan untuk masa depan.
                        </div>

                        <div className="grid grid-cols-2 px-4 md:px-0 sm:px-8 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-4 gap-3 lg:gap-8 md:gap-4 sm:gap-6">
                            <div className="rounded-md bg-card shadow-sm py-2 sm:py-6 px-5">
                                <Image className="mx-auto mb-5" alt="Akreditasi A" src={AkreditasiAImage} />
                                <span className="block font-semibold text-lg md:text-xl mb-1 md:mb-3">
                                    Madrasah Tsanawiyah
                                </span>
                                <span className="block text-gray-500">
                                    Terakreditasi A (Unggul)
                                </span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-2 sm:py-6 px-5">
                                <Image className="mx-auto mb-5" alt="Akreditasi A" src={AkreditasiAImage} />
                                <span className="block font-semibold text-lg md:text-xl mb-1 md:mb-3">
                                    Madrasah Aliyah
                                </span>
                                <span className="block text-gray-500">
                                    Terakreditasi A (Unggul)
                                </span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-2 sm:py-6 px-5">
                                <Image className="mx-auto mb-5" alt="PDF Logo" src={LogoImage} />
                                <span className="block font-semibold text-lg md:text-xl mb-1 md:mb-3">
                                    PDF
                                </span>
                                <span className="block text-gray-500">
                                    Pendidikan Diniyah Formal (PDF) Ulya
                                </span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-2 sm:py-6 px-5">
                                <Image className="mx-auto mb-5" alt="Akreditasi B" src={AkreditasiBImage} />
                                <span className="block font-semibold text-lg md:text-xl mb-1 md:mb-3">
                                    Ma'had Aly
                                </span>
                                <span className="block text-gray-500">
                                    Program Studi Fiqh & Ushul Fiqh
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* JALUR MASUK */}
                <div className="bg-gray-100 py-6 lg:py-10 md:py-8">
                    <div className="w-full lg:container mx-auto text-center lg:px-10 md:px-8 sm:px-6">
                        <div className="text-red-600 font-semibold text-md md:text-lg uppercase mb-3">
                            Pondok Pesantren Sumatera Thawalib Parabek
                        </div>
                        <div className="font-bold text-2xl sm:text-4xl mb-4">Jalur Masuk</div>
                        <div className="max-w-4xl mx-auto px-2 md:px-0 text-md md:text-base mb-10">
                            Dengan berbagai jalur masuk yang ditawarkan, Pondok Pesantren
                            Sumatera Thawalib Parabek memberikan peluang kepada calon santri
                            dari berbagai latar belakang untuk mendapatkan pendidikan Islami
                            yang berkualitas dan komprehensif.
                        </div>

                        <div className="grid grid-cols-2 px-4 md: px-0 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-3 gap-6 md:gap-10 lg:gap-20 md:gap-6">
                            {/* Item Jalur Masuk */}
                            <div className="rounded-md bg-card shadow-sm py-4 sm:py-6 px-2 sm:px-5">
                                <div className="mx-auto w-[60px] lg:w-[100px] sm:w-[80px] h-[60px] lg:h-[100px] sm:h-[80px] bg-success border rounded-full flex items-center justify-center mb-4">
                                    <Icon icon="la:school" className="text-white w-[30px] lg:w-[50px] sm:w-[40px] h-[30px] lg:h-[50px] sm:h-[40px]" />
                                </div>
                                <span className="block font-semibold text-base md:text-xl mb-1 md:mb-3">
                                    Jalur Reguler / Umum
                                </span>
                                <span className="block text-gray-500">
                                    (Tsanawiyah, Aliyah dan PDF)
                                </span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-4 sm:py-6 px-2 sm:px-5">
                                <div className="mx-auto w-[60px] lg:w-[100px] sm:w-[80px] h-[60px] lg:h-[100px] sm:h-[80px] bg-success border rounded-full flex items-center justify-center mb-4">
                                    <Icon icon="hugeicons:quran-01" className="text-white w-[30px] lg:w-[50px] sm:w-[40px] h-[30px] lg:h-[50px] sm:h-[40px]" />
                                </div>
                                <span className="block font-semibold text-base md:text-xl mb-1 md:mb-3">
                                    Jalur Tahfizh
                                </span>
                                <span className="block text-gray-500">(Tsanawiyah & Aliyah)</span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-4 sm:py-6 px-2 sm:px-5">
                                <div className="mx-auto w-[60px] lg:w-[100px] sm:w-[80px] h-[60px] lg:h-[100px] sm:h-[80px] bg-success border rounded-full flex items-center justify-center mb-4">
                                    <Icon icon="heroicons:academic-cap" className="text-white w-[30px] lg:w-[50px] sm:w-[40px] h-[30px] lg:h-[50px] sm:h-[40px]" />
                                </div>
                                <span className="block font-semibold text-base md:text-xl mb-1 md:mb-3">
                                    Prestasi Akademik
                                </span>
                                <span className="block text-gray-500">(Tsanawiyah)</span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-4 sm:py-6 px-2 sm:px-5">
                                <div className="mx-auto w-[60px] lg:w-[100px] sm:w-[80px] h-[60px] lg:h-[100px] sm:h-[80px] bg-success border rounded-full flex items-center justify-center mb-4">
                                    <Icon icon="academicons:semantic-scholar" className="text-white w-[30px] lg:w-[50px] sm:w-[40px] h-[30px] lg:h-[50px] sm:h-[40px]" />
                                </div>
                                <span className="block font-semibold text-base md:text-xl mb-1 md:mb-3">
                                    Jalur Banuhampu
                                </span>
                                <span className="block text-gray-500">(Tsanawiyah)</span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-4 sm:py-6 px-2 sm:px-5">
                                <div className="mx-auto w-[60px] lg:w-[100px] sm:w-[80px] h-[60px] lg:h-[100px] sm:h-[80px] bg-success border rounded-full flex items-center justify-center mb-4">
                                    <Icon icon="flowbite:school-outline" className="text-white w-[30px] lg:w-[50px] sm:w-[40px] h-[30px] lg:h-[50px] sm:h-[40px]" />
                                </div>
                                <span className="block font-semibold text-base md:text-xl mb-1 md:mb-3">
                                    Jalur Parabek
                                </span>
                                <span className="block text-gray-500">(Tsanawiyah)</span>
                            </div>
                            <div className="rounded-md bg-card shadow-sm py-4 sm:py-6 px-2 sm:px-5">
                                <div className="mx-auto w-[60px] lg:w-[100px] sm:w-[80px] h-[60px] lg:h-[100px] sm:h-[80px] bg-success border rounded-full flex items-center justify-center mb-4">
                                    <Icon icon="hugeicons:quran-02" className="text-white w-[30px] lg:w-[50px] sm:w-[40px] h-[30px] lg:h-[50px] sm:h-[40px]" />
                                </div>
                                <span className="block font-semibold text-base md:text-xl mb-1 md:mb-3">
                                    Jalur Kitab
                                </span>
                                <span className="block text-gray-500">(PDF)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PublicPage;