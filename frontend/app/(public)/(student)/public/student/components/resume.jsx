"use client"
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { formatDate, ucwords } from "@/lib/utils"

export default function StudentResumePage({ registration }) {

    return (
        <div className="bg-card rounded-lg p-4 sm:p-5 lg:p-6">
            <div className="bg-success text-white p-3 rounded-xl mb-4 text-sm sm:text-base">
                <Icon icon="carbon:information" className="inline w-6 h-6 sm:w-7 sm:h-7 me-2" />
                <span>
                    Terima kasih Bapak/Ibu/Wali Santri telah mendaftarkan anak Bapak/Ibu/Wali Santri.
                    Lakukan pembayaran Pendaftaran dan Unggah dokumen sebelum me-Unduh Kartu Ujian.
                    Kartu Ujian akan tersedia setelah dokumen divalidasi oleh Admin.
                </span>
            </div>
            <div className="text-base p-2 sm:p-5">
                <p className="text-sm sm:text-base">Berikut informasi Jadwal Ujian / Tes Seleksi masuk Calon Santri Baru Pondok Pesantre Sumatera Thawalib Parabek Bukittinggi Agam Tahun Akademik (2025 - 2026) Batch / Gelombang Pendaftaran "Gelombang I"</p>
                <div className="flex flex-col mt-6 text-center w-full sm:w-[450px] md:w-[500px] lg:w-[550px] mx-auto">
                    <div className="flex flex-col sm:flex-row p-3 bg-gray-100 gap-1 sm:gap-0 dark:text-gray-700">
                        <span className="sm:w-3/12 text-sm font-medium ">Hari / Tanggal</span>
                        <span className="hidden sm:block w-1/12">:</span>
                        <span className="sm:w-8/12 font-semibold">{formatDate(registration?.ppdb?.in_period ? registration?.ppdb?.in_period?.admission_test?.date : registration?.admission_exam_info?.date, true)}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row p-3 gap-1 sm:gap-0">
                        <span className="sm:w-3/12 text-sm font-medium">Waktu</span>
                        <span className="hidden sm:block w-1/12">:</span>
                        <span className="sm:w-8/12 font-semibold">{registration?.ppdb?.in_period ? registration?.ppdb?.in_period?.admission_test?.time : registration?.admission_exam_info?.time} WIB</span>
                    </div>
                    <div className="flex flex-col sm:flex-row p-3 bg-gray-100 gap-1 sm:gap-0 dark:text-gray-700">
                        <span className="sm:w-3/12 text-sm font-medium">Tempat Ujian</span>
                        <span className="hidden sm:block w-1/12">:</span>
                        <span className="sm:w-8/12 font-semibold">{registration?.test_location ? registration?.test_location : (registration?.ppdb?.in_period && ucwords(registration?.ppdb?.in_period?.admission_test?.location))}</span>
                    </div>
                </div>
                <div className="text-center mt-6 w-full sm:w-[600px] md:w-[650px] lg:w-[850px] mx-auto text-sm sm:text-base">
                    <p>Silahkan download dan cetak kartu ujian berikut ini sebagai bukti pendaftaran yang sah, dan ditunjukkan kepada panitia pada saat mengikuti tes seleksi masuk pada waktu dan tempat yang telah ditetapkan</p>
                </div>
                <div className="text-center text-xs sm:text-sm italic mt-4 w-full sm:w-[600px] md:w-[650px] lg:w-[850px] mx-auto">
                    <p>NB : Kartu ujian hanya bisa di download jika Bapak/Ibu/Wali Santri sudah melakukan pembayaran dan sudah divalidasi oleh admin.</p>
                </div>
                <div className="w-full sm:w-[450px] md:w-[500px] lg:w-[550px] mx-auto mt-6 text-center cursor-pointer">
                    <Button
                        onClick={() => window.open(registration?.admission_exam_card, "_blank")}
                        className=" w-full h-50 px-4 py-3 bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg flex flex-col items-center justify-center gap-1 text-sm sm:text-md cursor-pointer"
                        disabled={!registration?.admission_exam_card || registration?.admission_exam_card && !!registration?.admission_exam_card && registration?.status !== "STUDENT_VALIDATION" && registration?.invoice?.status !== "PAID"}
                    >
                        <Icon icon="icon-park-outline:download-two" className="block w-7 h-7 mx-auto" />
                        Download & Print Kartu Ujian
                    </Button>
                </div>
            </div>
        </div>
    )

}