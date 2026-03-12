"use client";
import React from "react";
import { useSidebar, useThemeStore } from "@/store";
import { useMediaQuery } from "@/hooks/use-media-query";
import ModuleSidebar from "./module";
import PopoverSidebar from "./popover";
import ClassicSidebar from "./classic";
import MobileSidebar from "./mobile-sidebar";

const Sidebar = ({ trans, menus, sourceLink }) => {
    const { sidebarType, collapsed } = useSidebar();
    const isDesktop = useMediaQuery("(min-width: 1280px)");

    let selectedSidebar = null;

    if (!isDesktop && (sidebarType === "popover" || sidebarType === "classic")) {
        selectedSidebar = <MobileSidebar collapsed={collapsed} sourceLink={sourceLink} />;
    } else {
        const sidebarComponents = {
            module: <ModuleSidebar collapsed={collapsed} trans={trans} />,
            popover: <PopoverSidebar collapsed={collapsed} trans={trans} menus={menus} sourceLink={sourceLink} />,
            classic: <ClassicSidebar trans={trans} />,
        };

        selectedSidebar = sidebarComponents[sidebarType] || <ModuleSidebar />;
    }

    return <div className="">{selectedSidebar}</div>;
};

export default Sidebar;
