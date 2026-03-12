import { SiteLogo } from "@/components/svg";
import { useSidebar } from "@/store";
import Image from "next/image";
import Link from "next/link";
import schoolLogo from "@/public/images/logo/logo-parabek.png"
import React from "react";

const SidebarLogo = ({ hovered }) => {
    const { sidebarType, setCollapsed, collapsed } = useSidebar();
    return (
        <div className="px-4 pt-1 pb-0.5 ">
            <div className=" flex items-center">
                <div className="flex flex-1 items-center gap-x-3  ">
                    {/* <SiteLogo className="text-primary h-8 w-8" /> */}
                    <div className="flex cursor-pointer lg:col-span-4 md:col-span-6 col-span-9">
                        <Link className="flex" href="/public">
                            <Image
                                src={schoolLogo}
                                alt="Logo"
                                className="w-[42px] xl:w-[30px] lg:w-[36px] sm:w-[16px] h-[56px] xl:h-[48px] lg:h-[50px] sm:h-[30px] object-contain"
                            />
                            {/* {(!collapsed || hovered) && ( */}
                            <div className="w-full ps-1 py-1">
                                <span className="block font-bold text-xs transform scale-y-[1.2] origin-middle">PONDOK PESANTREN</span>
                                <span className="block font-semibold text-xs">SUMATERA THAWALIB PARABEK</span>
                                <span className="block text-xs/4">Bukittinggi Agam</span>
                            </div>
                            {/* )} */}
                        </Link>
                    </div>
                    {/* {(!collapsed || hovered) && (
                        <div className="flex-1  text-xl text-primary  font-semibold">
                            Siakadjjjj
                        </div>
                    )} */}
                </div>
                {sidebarType === "classic" && (!collapsed || hovered) && (
                    <div className="flex-none lg:block hidden">
                        <div
                            onClick={() => setCollapsed(!collapsed)}
                            className={`h-4 w-4 border-[1.5px] border-default-900 dark:border-default-200 rounded-full transition-all duration-150
                                ${collapsed
                                    ? ""
                                    : "ring-2 ring-inset ring-offset-4 ring-default-900  bg-default-900  dark:ring-offset-default-300"
                                }
          `}
                        ></div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SidebarLogo;
