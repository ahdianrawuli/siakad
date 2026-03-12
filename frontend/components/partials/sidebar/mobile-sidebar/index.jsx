"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/store";
import SidebarLogo from "../common/logo";
import MenuLabel from "../common/menu-label";
import { ScrollArea } from "@/components/ui/scroll-area";
import SingleMenuItem from "./single-menu-item";

import { useMenuStore } from "@/store/menu.store";

const MobileSidebar = ({ collapsed, className, sourceLink }) => {
    const { sidebarBg, mobileMenu, setMobileMenu } = useSidebar();
    const { menus, } = useMenuStore();
    const { publicMenus, } = useMenuStore();
    
    const mobileMenus = (sourceLink === 'cms') ? menus : publicMenus

    return (
        <>
            <div
                className={cn(
                    "fixed top-0  bg-card h-full w-[264px] z-[9999] ",
                    className,
                    {
                        " -left-[300px] invisible opacity-0  ": !mobileMenu,
                        " left-0 visible opacity-100  ": mobileMenu,
                    }
                )}
            >
                {sidebarBg !== "none" && (
                    <div
                        className=" absolute left-0 top-0   z-[-1] w-full h-full bg-cover bg-center opacity-[0.07]"
                        style={{ backgroundImage: `url(${sidebarBg})` }}
                    ></div>
                )}
                <SidebarLogo collapsed={collapsed} />
                <ScrollArea
                    className={cn("sidebar-menu  h-[calc(100%-80px)] ", {
                        "px-4": !collapsed,
                    })}
                >
                    <ul
                        className={cn("", {
                            " space-y-2 text-center": collapsed,
                        })}
                    >
                        {mobileMenus.map((item, i) => (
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
                                            sourceLink={sourceLink}
                                        />
                                    ))
                                )}
                            </li>
                        ))}
                    </ul>
                </ScrollArea>
            </div>
            {mobileMenu && (
                <div
                    onClick={() => setMobileMenu(false)}
                    className="overlay bg-black/60 backdrop-filter backdrop-blur-sm opacity-100 fixed inset-0 z-[999]"
                ></div>
            )}
        </>
    );
};

export default MobileSidebar;
