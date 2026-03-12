"use client"
import "@/app/assets/scss/globals.scss"
import "@/app/assets/scss/theme.scss";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import schoolLogo from "@/public/images/logo/logo-parabek.png"

import { cn } from "@/lib/utils";
import { userPublicAuthStore } from "@/store/public.auth.store";

export default function PublicHeader({ className = "" }) {
    const pathname = usePathname();
    const userPublic = userPublicAuthStore((state) => state.userPublic);

    const menuItems = [
        { href: "/public", label: "Home" },
        // { href: "/public/booklet", label: "Booklet" },
        { href: "/public/prosedur", label: "Prosedur" },
        { href: "/public/status-daftar", label: "Status Daftar" },
    ];

    return (
        <header className="w-full bg-card/90">
            <nav className={cn("sticky top-0 z-50 ", className)}>
                <div className="w-full lg:container mx-auto py-2 grid grid-cols-12 gap-x-[10px] px-2 md:px-6 lg:px-10 gap-y-3 border-b border-solid">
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

                    <div className="lg:col-span-6 md:col-span-12 col-span-12 order-3 lg:order-2">
                        {/* Menu */}
                        <div className="flex justify-center gap-1 md:gap-4 space-x-2 h-full">
                            {menuItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <span
                                        key={`span-${item.label}`}
                                        className="flex items-center"
                                    >
                                        <Link
                                            key={`link-${item.label}`}
                                            href={item.href}
                                            className={`
                                                            relative 
                                                            ${isActive ? "text-orange-600 font-semibold after:scale-x-100 " : "text-gray-700 "} 
                                                            text-xs xl:text-base md:text-sm uppercase font-semibold p-3 px-2 md:px-4
                                                            after:content-[''] after:absolute after:left-0 after:bottom-0 
                                                            after:w-full after:h-[3px] after:bg-orange-400
                                                            after:origin-center after:scale-x-0 after:transition-transform after:duration-300
                                                            hover:after:scale-x-100 hover:text-orange-600
                                                        `}
                                        >
                                            {item.label}
                                        </Link>
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                    {/* Action Buttons */}
                    <div className="lg:col-span-2 md:col-span-6 col-span-3 flex lg:flex-row md:flex-row sm:flex-row flex-col sm:justify-end justify-center gap-x-2 gap-y-2 items-center xl:text-base md:text-xs text-xs order-2 lg:order-3">
                        {userPublic ? (
                            <Link href="/public/student"
                                className="
                                        md:inline-flex items-center justify-center text-center
                                        md:h-8 xl:h-10 w-[80px] md:w-[100px] py-1 md:py-2 font-normal md:font-semibold rounded-lg
                                        bg-primary text-primary-foreground hover:bg-primary/80
                                    "
                            >
                                <div className="login">STUDENT</div>
                            </Link>
                        ) : (
                            <Link href="/public/auth/login"
                                className="
                                        md:inline-flex items-center justify-center text-center
                                        md:h-8 xl:h-10 w-[80px] md:w-[100px] py-1 md:py-2 text-success font-normal md:font-semibold rounded-lg
                                        bg-secondary hover:bg-secondary/80
                                    "
                            >
                                <div className="login">MASUK</div>
                            </Link>
                        )}
                        <Link
                            href="/public/register"
                            className="
                                        md:inline-flex items-center justify-center text-center
                                        md:h-8 xl:h-10 w-[80px] w-[100px] py-1 md:py-2 text-white font-normal md:font-semibold rounded-lg
                                        bg-success hover:bg-success/80
                                    "
                        >
                            <div className="depth-5-frame-0">
                                <div className="register">DAFTAR</div>
                            </div>
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
}