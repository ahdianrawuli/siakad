"use client";
import React from "react";

import { Badge } from "@/components/ui/badge";
import { cn, isLocationMatch, translate, getDynamicPath } from "@/lib/utils";

import { Icon } from "@iconify/react";

import * as Tooltip from "@radix-ui/react-tooltip";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useLoadingStore } from "@/store";

const SingleMenuItem = ({ item, collapsed, trans, sourceLink = 'cms' }) => {
    const { badge, title, onClick } = item;
    let { href } = item

    const pathname = usePathname();
    const locationName = getDynamicPath(pathname);
    const router = useRouter();
    const { setLoading } = useLoadingStore();
    const CMS_PREFIX = "/cms";
    const PUBLIC_PREFIX = "/public";
    href = (sourceLink === 'cms' ? CMS_PREFIX : PUBLIC_PREFIX) + href;

    const handleMenuClick = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (typeof onClick === "function") {
            await onClick();
            setLoading(false);
            return;
        }

        if (href) {
            if (locationName === href) {
                router.refresh();
                setLoading(false);
            } else {
                router.push(href);
            }
        }
    };

    return (
        <>
            {collapsed ? (
                <div className="">
                    <Tooltip.Provider>
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <span
                                    className={cn(
                                        "h-12 w-12 mx-auto rounded-md  transition-all duration-300 inline-flex flex-col items-center justify-center  relative  ",
                                        {
                                            "bg-primary/90 text-primary-foreground data-[state=delayed-open]:bg-primary":
                                                isLocationMatch(href, locationName),
                                            " text-default-600 data-[state=delayed-open]:bg-primary-100 data-[state=delayed-open]:text-primary ":
                                                !isLocationMatch(href, locationName),
                                        }
                                    )}
                                    onClick={handleMenuClick}
                                    style={{ cursor: "pointer" }}
                                >
                                    <Icon icon={item.icon} className="w-6 h-6" />
                                </span>
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                                <Tooltip.Content
                                    side="right"
                                    className="bg-primary  text-primary-foreground data-[state=delayed-open]:data-[side=top]:animate-slideDownAndFade data-[state=delayed-open]:data-[side=right]:animate-slideLeftAndFade data-[state=delayed-open]:data-[side=left]:animate-slideRightAndFade data-[state=delayed-open]:data-[side=bottom]:animate-slideUpAndFade text-violet11 select-none rounded-[4px]  px-[15px] py-[10px] text-[15px] leading-none  shadow-sm will-change-[transform,opacity]"
                                    sideOffset={5}
                                >
                                    {translate(title, trans)}
                                    <Tooltip.Arrow className="fill-primary" />
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    </Tooltip.Provider>
                </div>
            ) : (
                <div
                    className={cn(
                        "flex gap-3  text-default-700 text-sm capitalize px-[10px] font-medium py-3 rounded cursor-pointer hover:bg-primary/90 hover:text-primary-foreground/90",
                        {
                            "bg-primary text-primary-foreground": isLocationMatch(
                                href,
                                locationName
                            ),
                        }
                    )}
                    onClick={handleMenuClick}
                >
                    <span className="flex-grow-0">
                        {/* <item.icon className="w-5 h-5" /> */}
                        <Icon icon={item.icon} className="w-5 h-5" />
                    </span>
                    <div className="text-box flex-grow ">{translate(title, trans)}</div>
                    {badge && <Badge className=" rounded">{item.badge}</Badge>}
                </div>
            )}
        </>
    );
};

export default SingleMenuItem;
