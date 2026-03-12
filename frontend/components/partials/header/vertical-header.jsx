import React from "react";
import { useSidebar, useThemeStore } from "@/store";
import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { Search } from "lucide-react";
import { SiteLogo } from "@/components/svg";
import schoolLogo from "@/public/images/logo/logo-parabek.png"
import Link from "next/link";
import { useMediaQuery } from "@/hooks/use-media-query";

const MenuBar = ({ collapsed, setCollapsed }) => {
    return (
        <button
            className="relative group  disabled:cursor-not-allowed opacity-50"
            onClick={() => setCollapsed(!collapsed)}
        >
            <div className="">
                <div
                    className={cn(
                        "flex flex-col justify-between w-[20px] h-[16px] transform transition-all duration-300 origin-center overflow-hidden",
                        {
                            "-translate-x-1.5 rotate-180": collapsed,
                        }
                    )}
                >
                    <div
                        className={cn(
                            "bg-card-foreground h-[2px] transform transition-all duration-300 origin-left delay-150",
                            {
                                "rotate-[42deg] w-[11px]": collapsed,
                                "w-7": !collapsed,
                            }
                        )}
                    ></div>
                    <div
                        className={cn(
                            "bg-card-foreground h-[2px] w-7 rounded transform transition-all duration-300",
                            {
                                "translate-x-10": collapsed,
                            }
                        )}
                    ></div>
                    <div
                        className={cn(
                            "bg-card-foreground h-[2px] transform transition-all duration-300 origin-left delay-150",
                            {
                                "-rotate-[43deg] w-[11px]": collapsed,
                                "w-7": !collapsed,
                            }
                        )}
                    ></div>
                </div>
            </div>
        </button>
    );
};

const VerticalHeader = ({ handleOpenSearch, sourceLink }) => {
    const { collapsed, setCollapsed, subMenu, sidebarType } = useSidebar();
    const { layout } = useThemeStore();
    const isDesktop = useMediaQuery("(min-width: 1280px)");
    const isMobile = useMediaQuery("(min-width: 768px)");
    let LogoContent = null;
    let menuBarContent = null;
    let searchButtonContent = null;

    const hrefLogo = (sourceLink === 'cms') ? '/cms' : '/public';

    const MainLogo = (
        <Link className="flex" href={hrefLogo}>
            <Image
                src={schoolLogo}
                alt="Logo"
                width={40}
                height={40}
                className="w-[30px] lg:w-[40px] sm:w-[16px] h-[40px] lg:h-[40px] md:h-[30px] sm:h-[30px] object-contain"
            />
        </Link>
        // <Link href="/dashboard" className=" text-primary ">
        //   <SiteLogo className="h-7 w-7" />
        // </Link>
    );
    const SearchButton = (
        <div className="">
            <button
                className=" inline-flex  gap-2 items-center text-default-600 text-sm"
                onClick={handleOpenSearch}
            >
                <span>
                    <Search className=" h-4 w-4" />
                </span>
                <span className=" md:block hidden"> Search...</span>
            </button>
        </div>
    );
    if (layout === "semibox" && !isDesktop) {
        LogoContent = MainLogo;
    }
    if (
        layout === "vertical" &&
        !isDesktop &&
        isMobile &&
        sidebarType === "module"
    ) {
        LogoContent = MainLogo;
    }
    if (layout === "vertical" && !isDesktop && sidebarType !== "module") {
        LogoContent = MainLogo;
    }

    // menu bar content condition
    if (isDesktop && sidebarType !== "module") {
        menuBarContent = (
            <MenuBar collapsed={collapsed} setCollapsed={setCollapsed} />
        );
    }
    if (sidebarType === "module") {
        menuBarContent = (
            <MenuBar collapsed={collapsed} setCollapsed={setCollapsed} />
        );
    }
    if (sidebarType === "classic") {
        menuBarContent = null;
    }
    if (subMenu && isDesktop) {
        menuBarContent = null;
    }
    if (sidebarType === "module" && isMobile) {
        searchButtonContent = SearchButton;
    }
    if (sidebarType === "classic" || sidebarType === "popover") {
        searchButtonContent = SearchButton;
    }
    return (
        <>
            <div className="flex items-center md:gap-6 gap-3">
                {LogoContent}
                {menuBarContent}
                {/* {searchButtonContent} */}
            </div>
        </>
    );
};

export default VerticalHeader;
