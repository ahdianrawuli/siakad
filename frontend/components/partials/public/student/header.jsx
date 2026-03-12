"use client"
import "@/app/assets/scss/globals.scss"
import "@/app/assets/scss/theme.scss";

import Link from "next/link";
import Image from "next/image";
import schoolLogo from "@/public/images/logo/logo-parabek.png"

import { cn } from "@/lib/utils";
import { useSidebar, useThemeStore } from "@/store";
import { usePathname } from "next/navigation";

export default function PublicStudentHeader({ className = "" }) {
    const { collapsed, sidebarType, setCollapsed, subMenu } = useSidebar();
    const pathname = usePathname();

    const menuItems = [
        { href: "/public", label: "Home" },
        { href: "/public/booklet", label: "Booklet" },
        { href: "/public/prosedur", label: "Prosedur" },
        { href: "/public/status-daftar", label: "Status Daftar" },
    ];

    const MainLogo = (
        <div className="flex cursor-pointer lg:col-span-4 md:col-span-6 col-span-9">
            <Link className="flex" href="/public">
                <Image
                    src={schoolLogo}
                    alt="Logo"
                    className="w-[44px] xl:w-[82px] lg:w-[60px] sm:w-[48px] h-[72px] xl:h-[110px] lg:h-[80px] md:h-[72px] sm:h-[72px] object-contain"
                />
                <div className="w-full ps-1 lg:ps-2 md:ps-1 xl:py-4 lg:py-2 sm:ps-2 sm:py-2 py-2">
                    <span className="block font-bold xl:text-lg/8 lg:text-base/6 sm:text-md/4 text-sm/4 transform scale-y-[1.5] origin-middle mb-0.2">PONDOK PESANTREN</span>
                    <span className="block font-semibold xl:text-lg/4 lg:text-md/6 sm:text-xs text-xs/4">SUMATERA THAWALIB PARABEK</span>
                    <span className="block xl:text-lg lg:text-md sm:text-xs text-xs/4">Bukittinggi Agam</span>
                </div>
            </Link>
        </div>
    );

    return (
        <div className="z-50 ltr:xl:ml-[264px] rtl:xl:mr-[264px] sticky top-0">
            <div className="w-full bg-card/90 backdrop-blur-lg md:px-2 px-[5px] py-1.5 border-b">
                <div className="flex justify-between items-center h-full">
                    <div className="flex cursor-pointer lg:col-span-4 md:col-span-6 col-span-9">
                        <Link className="flex" href="/public">
                            <Image
                                src={schoolLogo}
                                alt="Logo"
                                width={30}
                                height={30}
                                className="w-[42px] xl:w-[30px] lg:w-[8px] sm:w-[16px] h-[20px] xl:h-[58px] lg:h-[28px] md:h-[30px] sm:h-[30px] object-contain"
                            />
                            <div className="w-full ps-1 py-1">
                                <span className="block font-bold text-xs transform scale-y-[1.2] origin-middle">PONDOK PESANTREN</span>
                                <span className="block font-semibold text-xs">SUMATERA THAWALIB PARABEK</span>
                                <span className="block text-xs/4">Bukittinggi Agam</span>
                            </div>
                        </Link>
                    </div>
                    <div className="nav-tools flex items-center  gap-2">
                        meong
                    </div>
                </div>
            </div>
        </div>
    )

}