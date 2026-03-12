"use client";
import React, { useState } from "react";

import { cn } from "@/lib/utils";
import SidebarLogo from "../common/logo";
import MenuLabel from "../common/menu-label";
import SingleMenuItem from "./single-menu-item";
import { useSidebar, useThemeStore } from "@/store";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePathname } from "next/navigation";

const PopoverSidebar = ({ trans, menus = [], sourceLink }) => {
    const { collapsed, sidebarBg } = useSidebar();
    const { layout, isRtl } = useThemeStore();

    const pathname = usePathname();
    
    return (
        <>
            <div
                className={cn("fixed top-0 border-r  ", {
                    "w-[264px]": !collapsed,
                    "w-[72px]": collapsed,
                    "m-6 bottom-0   bg-card rounded-md": layout === "semibox",
                    "h-full   bg-card ": layout !== "semibox",
                })}
            >
                {sidebarBg !== "none" && (
                    <div
                        className=" absolute left-0 top-0 z-[-1] w-full h-full bg-cover bg-center opacity-[0.07]"
                        style={{ backgroundImage: `url(${sidebarBg})` }}
                    ></div>
                )}
                <SidebarLogo collapsed={collapsed} />
                <Separator />
                <ScrollArea
                    className={cn("sidebar-menu h-[calc(100%-80px)] ", {
                        "px-4": !collapsed,
                    })}
                >
                    <ul
                        dir={isRtl ? "rtl" : "ltr"}
                        className={cn(" space-y-1", {
                            " space-y-2 text-center": collapsed,
                        })}
                    >
                        {menus.map((item, i) => (
                            <li key={`menu_key_${i}`}>

                                {!collapsed && item.isHeader && Array.isArray(item.child) && item.child.length > 0 && (
                                    <MenuLabel item={item} />
                                )}

                                {Array.isArray(item.child) && item.child.length > 0 && (
                                    item.child.map((childItem, j) => (
                                        <SingleMenuItem
                                            key={childItem.href || childItem.title || j}
                                            item={childItem}
                                            collapsed={collapsed}
                                            trans={trans}
                                            sourceLink={sourceLink}
                                        />
                                    ))
                                )}
                            </li>
                        ))}
                    </ul>
                </ScrollArea>
            </div>
        </>
    );
};

export default PopoverSidebar;
