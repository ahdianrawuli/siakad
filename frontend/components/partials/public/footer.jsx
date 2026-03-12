"use client"
import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";

export default function PublicFooter() {
    return (
        <footer
            className={
                "bg-success relative "
            }
        >
            <div className="w-full lg:container mx-auto flex flex-col text-white md:px-6 lg:px-10 gap-y-3">
                <div className="grid grid-cols-12 gap-4 pt-6 mb-4 px-4 md:px-0">
                    <div className="col-span-12 sm:col-span-4 text-center sm:text-left flex flex-col gap-4 pb-5 sm:pb-0 mb-3 sm:mb-0 border-b-2 sm:border-b-0 border-gray-20 sm:border-transparent">
                        <div className="flex flex-col gap-4">
                            <div className="text-xl leading-[21px] font-bold">
                                Perlu bantuan ?{" "}
                            </div>
                            <div className="text-base leading-[21px] font-normal">
                                Jangan ragu untuk menghubungi atau kunjungi website kami{" "}
                            </div>
                        </div>
                        <div className="flex flex-row gap-4 justify-center sm:justify-start">
                            <Button
                                variant="solid"
                                color="primary"
                                size="lg"
                                className=""
                                onClick={() => window.open("https://wa.me/6281260959820", "_blank")}
                            >
                                <Icon icon="ic:twotone-whatsapp" height="30" />
                                <div className="text-base font-semibold py-1 ms-3">
                                    081260959820
                                </div>
                            </Button>
                        </div>
                    </div>
                    <div className="col-span-12 sm:col-span-5 flex flex-col gap-4 pb-5 sm:pb-0 mb-3 sm:mb-0 border-b-2 sm:border-b-0 border-gray-20 sm:border-transparent">
                        <div className="flex flex-col gap-4 text-center sm:text-left">
                            <div className="text-xl leading-[21px] font-bold">
                                Alamat Kampus{" "}
                            </div>
                            <div className="text-base leading-[21px] font-normal">
                                Jorong Parabek, Kecamatan Banuhampu, Kabupaten agam, Provinsi Sumatera Barat
                            </div>
                            <div className="gap-2">
                                <div className="text-base font-semibold text-left w-full">
                                    <a
                                        href="https://www.thawalib-parabek.sch.id/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center"
                                    >
                                        <Icon
                                            icon="iconoir:internet"
                                            width="28"
                                            height="28"
                                            className="me-3 shrink-0"
                                        />
                                            https://www.thawalib-parabek.sch.id/
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 sm:col-span-3 gap-4">
                        <div className="flex flex-col gap-4">
                            <div className="text-xl leading-[21px] font-semibold text-center sm:text-right">
                                Sosial Media{" "}
                            </div>
                            <div className="flex flex-row gap-4 justify-center sm:justify-end">
                                <Icon icon="skill-icons:instagram" className="w-8 h-8 cursor-pointer" onClick={() => window.open("https://www.instagram.com/thawalibparabek", "_blank")}/>
                                <Icon icon="devicon:facebook" className="w-8 h-8 cursor-pointer" onClick={() => window.open("https://www.facebook.com/sumaterathawalib.parabek", "_blank")}/>
                                <Icon icon="logos:youtube-icon" className="w-10 h-8 cursor-pointer" onClick={() => window.open("https://www.youtube.com/@ThawalibParabek", "_blank")}/>
                                <Icon icon="logos:tiktok-icon" className="w-8 h-8 cursor-pointer" onClick={() => window.open("https://www.tiktok.com/@thawalibparabek", "_blank")}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-solid border-white border-t py-4 flex flex-row gap-2.5 self-stretch">
                    <div className="text-center text-base font-normal relative flex-1">
                        <span>
                            <span>
                                Copyright
                            </span>
                            <span>
                                © 2025 PSB Sumatera Thawalib Parabek
                            </span>
                        </span>{" "}
                    </div>
                </div>
            </div>
        </footer>
    );
};
