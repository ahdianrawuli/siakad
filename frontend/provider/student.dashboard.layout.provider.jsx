"use client";
import "@/app/assets/scss/globals.scss"
import "@/app/assets/scss/theme.scss";

import React, { useEffect } from "react";
import Header from "@/components/partials/header";
import Sidebar from "@/components/partials/sidebar";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/store";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Footer from "@/components/partials/footer";
import { useMediaQuery } from "@/hooks/use-media-query";
import MobileSidebar from "@/components/partials/sidebar/mobile-sidebar";
import HeaderSearch from "@/components/header-search";
import { useMounted } from "@/hooks/use-mounted";
import LayoutLoader from "@/components/layout-loader";
import { useMenuStore } from "@/store/menu.store";
import { useLoadingStore } from "@/store";
import { studentLogout } from "@/lib/auth"

const StudentDashBoardLayoutProvider = ({ children, trans }) => {
    const { collapsed } = useSidebar();
    const { publicMenus, setPublicMenus } = useMenuStore();
    const [open, setOpen] = React.useState(false);
    const location = usePathname();
    const isMobile = useMediaQuery("(min-width: 768px)");
    const mounted = useMounted();
    const { isLoading, setLoading, withLoader } = useLoadingStore();
    const logout = studentLogout();

    const menus = [
        {
            isHeader: true,
            title: "Overview",
            child: [
                {
                    title: "Progress",
                    icon: "pajamas:progress",
                    href: "/student/progress"
                }
            ]
        },
        {
            isHeader: true,
            title: "Main Menu",
            child: [
                {
                    title: "Data Santri",
                    icon: "hugeicons:students",
                    href: "/student/profile"
                },
                {
                    title: "Pembayaran",
                    icon: "hugeicons:payment-02",
                    href: "/student/payment"
                },
                {
                    title: "Dokumen",
                    icon: "mi:document",
                    href: "/student/document"
                },
                {
                    title: "Resume",
                    icon: "qlementine-icons:resume-16",
                    href: "/student/resume"
                },
            ]
        },
        {
            isHeader: true,
            title: "Auth",
            child: [
                {
                    title: "Logout",
                    icon: "gridicons:sign-out",
                    onClick: logout,
                    isLogout: true
                },
            ]
        }
    ]

    useEffect(() => {
        setLoading(false);
        setPublicMenus(menus)
    }, [location]);

    if (!mounted) {
        return <LayoutLoader />;
    }

    return (
        <>
            {isLoading && (
                <LayoutLoader withLoader={withLoader} />
            )}
            <Header handleOpenSearch={() => setOpen(false)} trans={trans} sourceLink="public" />
            <Sidebar trans={trans} menus={publicMenus} sourceLink="public" />

            <div
                className={cn("content-wrapper transition-all duration-150 ", {
                    "ltr:xl:ml-[264px] rtl:xl:mr-[264px] ": !collapsed,
                    "ltr:xl:ml-[72px] rtl:xl:mr-[72px]": collapsed,
                })}
            >
                <div
                    className={cn(
                        "  md:pt-6 py-4 md:px-6 px-4  page-min-height ",
                        {}
                    )}
                >
                    <LayoutWrapper
                        isMobile={isMobile}
                        setOpen={setOpen}
                        open={open}
                        location={location}
                        sourceLink="public"
                    >
                        {children}
                    </LayoutWrapper>
                </div>
            </div>
            <Footer trans={trans} />
        </>
    );
};

export default StudentDashBoardLayoutProvider;

const LayoutWrapper = ({ children, isMobile, setOpen, open, location, sourceLink }) => {
    return (
        <>
            <motion.div
                key={location}
                initial="pageInitial"
                animate="pageAnimate"
                exit="pageExit"
                variants={{
                    pageInitial: {
                        opacity: 0,
                        y: 50,
                    },
                    pageAnimate: {
                        opacity: 1,
                        y: 0,
                    },
                    pageExit: {
                        opacity: 0,
                        y: -50,
                    },
                }}
                transition={{
                    type: "tween",
                    ease: "easeInOut",
                    duration: 0.5,
                }}
            >
                <main>{children}</main>
            </motion.div>

            <MobileSidebar className="left-[300px]" sourceLink={sourceLink} />
            <HeaderSearch open={open} setOpen={setOpen} />
        </>
    );
};
