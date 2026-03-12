import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import thanksIcon from "@/public/images/other/thanks-icon.png"

const ThanksModal = ({ isOpen, setIsOpen, handleSubmit, activeIndex }) => {
    return (
        <div>
            {isOpen && (
                <Dialog open={isOpen} onOpenChange={() => setIsOpen(false)}>
                    <DialogContent size="5xl" hiddenCloseIcon={true} DialogDescription>
                        <DialogHeader className="flex flex-col gap-5 items-start justify-start text-sm 2xl:text-base">
                            <DialogTitle></DialogTitle>
                            <DialogDescription className="font-semibold text-black text-center text-md xl:text-lg px-6">
                                Dengan mengisi formulir pendaftara ini, Anda menyatakan telah membaca, memahami, dan menyetujui syarat dan ketentuan berikut:
                            </DialogDescription>
                        </DialogHeader>
                        <div className={"bg-white p-6 flex flex-col gap-4 items-center justify-start rounded-lg max-h-[90vh] overflow-y-auto"}>
                            {
                                activeIndex === 1 &&
                                <div className="flex flex-col gap-5 items-start justify-start text-sm 2xl:text-base">
                                    <ul className="list-decimal ps-5">
                                        <li>
                                            <span className="block font-semibold">Kebenaran Data</span>
                                            <p className="mb-3">Anda menyatakan bahwa seluruh data yang diisi dalam formulir ini adalah benar dan dapat dipertanggungjawabkan. Kesalahan atau ketidaklengkapan data dapat berakibat pada pembatalan pendaftaran.</p>
                                        </li>

                                        <li>
                                            <span className="block font-semibold">Proses Seleksi</span>
                                            <p className="mb-3">Pendaftaran tidak menjamin penerimaan. Seluruh calon santri akan melalui proses seleksi sesuai dengan ketentuan yang berlaku di Pesantren.</p>
                                        </li>

                                        <li>
                                            <span className="block font-semibold">Dokumen Pendukung</span>
                                            <p className="mb-3">Anda diwajibkan untuk mengunggah seluruh dokumen pendukung yang diminta. Dokumen yang tidak lengkap atau tidak valid dapat mempengaruhi status pendaftaran.</p>
                                        </li>

                                        <li>
                                            <span className="block font-semibold">Pembayaran Biaya Pendaftaran</span>
                                            <p className="mb-3">Biaya pendaftaran yang telah dibayarkan tidak dapat dikembalikan, kecuali dalam kondisi tertentu yang ditentukan oleh pihak pesantren.</p>
                                        </li>

                                        <li>
                                            <span className="block font-semibold">Privasi dan Keamanan Data</span>
                                            <p className="mb-3">Data yang Anda berikan akan digunakan hanya untuk keperluan proses seleksi dan administrasi. Kami menjamin bahwa data Anda akan disimpan dengan aman dan tidak akan disebarluaskan kepada pihak ketiga tanpa izin.</p>
                                        </li>

                                        <li>
                                            <span className="block font-semibold">Keputusan Penerimaan</span>
                                            <p className="mb-3">Keputusan penerimaan santri baru sepenuhnya berada di tangan panitia penerimaan santri baru Pesantren dan bersifat final.</p>
                                        </li>
                                    </ul>
                                    <div className="flex justify-end gap-4 p-2 self-stretch">
                                        <DialogClose asChild>
                                            <Button
                                                color="destructive"
                                                variant="soft"
                                                className="min-w-[136px]"
                                            >
                                                Batal
                                            </Button>
                                        </DialogClose>
                                        <Button
                                            color="success"
                                            onClick={() => {
                                                handleSubmit()
                                            }}
                                        >
                                            Setuju & Mendaftar
                                        </Button>
                                    </div>

                                </div>
                            }
                            {
                                activeIndex === 2 &&
                                <>
                                    <Image
                                        className="w-[247px] h-[200px]"
                                        alt="Thanks Success Register"
                                        style={{ objectFit: "cover", aspectRatio: "247/200" }}
                                        src={thanksIcon}
                                    />
                                    <div className="flex flex-col gap-5 items-start justify-start">
                                        <div className="flex flex-col gap-4 items-center justify-center w-full">
                                            <div className="text-center text-2xl font-semibold">
                                                Terima kasih telah mendaftarkan putra/putri Anda!{" "}
                                            </div>
                                            <div className="text-center text-gray-600 text-base self-stretch">
                                                Data formulir telah berhasil kami terima. Informasi selanjutnya akan
                                                kami kirimkan melalui email atau WhatsApp. Jika ada pertanyaan lebih
                                                lanjut, silakan hubungi panitia penerimaan di nomor [Nomor Kontak
                                                Panitia].{" "}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-4 p-2 self-stretch">
                                        <Button
                                            variant="primary"
                                        >
                                            <Link href="/public">Kembali ke Beranda</Link>
                                        </Button>
                                    </div>
                                </>
                            }
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
};

export default ThanksModal;