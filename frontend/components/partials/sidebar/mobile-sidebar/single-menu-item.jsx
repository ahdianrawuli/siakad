import React from "react";

import { Badge } from "@/components/ui/badge";
import { cn, isLocationMatch, getDynamicPath } from "@/lib/utils";

import { Icon } from "@iconify/react";

import { useSidebar } from "@/store";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useLoadingStore } from "@/store";

const SingleMenuItem = ({ item, collapsed, sourceLink = 'cms' }) => {
    const { sidebarBg, mobileMenu, setMobileMenu } = useSidebar();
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

            setMobileMenu(false)
        }
    };

    return (
        <>
            {collapsed ? (
                <div className="">
                    <span
                        className={cn(
                            "h-12 w-12 mx-auto rounded-md  transition-all duration-300 inline-flex flex-col items-center justify-center  relative  ",
                            {
                                "bg-primary text-primary-foreground ": isLocationMatch(
                                    href,
                                    locationName
                                ),
                                " text-default-600  ": !isLocationMatch(href, locationName),
                            }
                        )}
                    >
                        <item.icon className="w-6 h-6" />
                    </span>
                </div>
            ) : (
                <div
                    className={cn(
                        "flex gap-3  text-default-700 text-sm capitalize px-[10px] py-3 rounded cursor-pointer hover:bg-primary hover:text-primary-foreground",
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
                        <Icon icon={item.icon} className="w-5 h-5" />
                    </span>
                    <div className="text-box flex-grow">{title}</div>
                    {badge && <Badge className=" rounded">{item.badge}</Badge>}
                </div>
            )}
        </>
    );
};

export default SingleMenuItem;
