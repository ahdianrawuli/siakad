"use client";
import React, { useEffect, useState } from "react";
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
import { useLoadingStore } from "@/store";
import { useMenuStore } from "@/store/menu.store";
import { userAuthStore } from "@/store/auth.store";

import Users from "@api/users";

const DashBoardLayoutProvider = ({ children, trans }) => {
    const { collapsed } = useSidebar();
    const [open, setOpen] = React.useState(false);
    const { menus, setMenus } = useMenuStore();
    const location = usePathname();
    const isMobile = useMediaQuery("(min-width: 768px)");
    const mounted = useMounted();
    const { isLoading, setLoading, withLoader } = useLoadingStore();
    const { hydrated, accessToken } = userAuthStore();

    const getMenusTree = async () => {
        try {
            if (menus.length > 0) return;

            const permissions = [];
            const res = await Users.menu.tree();

            res.data.forEach(item => {
                permissions.push({
                    isHeader: true,
                    title: item.parent_name,
                    child: item.child ? item.child.map(child => ({
                        title: child.name,
                        icon: child.icon,
                        href: child.url,
                    })) : [],
                })
            });

            setMenus(permissions)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        if (!hydrated || !accessToken) return;
        getMenusTree();
    }, []);

    useEffect(() => {
        setLoading(false);
    }, [location]);

    if (!mounted) {
        return <LayoutLoader />;
    }

    return (
        <>
            {isLoading && (
                <LayoutLoader withLoader={withLoader} />
            )}
            <Header handleOpenSearch={() => setOpen(true)} trans={trans} sourceLink="cms" />
            <Sidebar trans={trans} menus={menus} sourceLink="cms" />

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
                        sourceLink="cms"
                    >
                        {children}
                    </LayoutWrapper>
                </div>
            </div>
            <Footer trans={trans} />
        </>
    );
};

export default DashBoardLayoutProvider;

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
