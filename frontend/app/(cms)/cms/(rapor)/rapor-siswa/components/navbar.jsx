"use client";
import { Fragment } from "react";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

const Navbar = ({ school }) => {
    const location = usePathname();

    const menuItems = [
        {
            title: "Overview",
            link: "/cms/rapor-siswa",
        },
        {
            title: "Input Nilai",
            link: "/cms/rapor-siswa/input",
        },
        {
            title: "Setting Rapor",
            link: "/cms/rapor-siswa/setting",
        },
    ];

    return (
        <Fragment>
            {/* Breadcrumb Section */}
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Rapor Siswa</BreadcrumbItem>
            </Breadcrumbs>

            {/* Tabs Navbar */}
            <Card className="mt-4">
                <CardContent className="p-0">
                    <div className="flex justify-start gap-10 px-6 pt-4">
                        {menuItems.map((item, index) => {
                            const isActive = location === item.link;
                            return (
                                <Link
                                    key={index}
                                    href={item.link}
                                    className={cn(
                                        "relative pb-3 text-sm font-semibold transition-colors duration-150",
                                        isActive
                                            ? "text-blue-600"
                                            : "text-gray-600 hover:text-blue-500"
                                    )}
                                >
                                    {item.title}
                                    <span
                                        className={cn(
                                            "absolute left-0 -bottom-[1px] h-[2px] bg-blue-600 rounded-full transition-all duration-300 ease-in-out",
                                            isActive ? "w-full opacity-100" : "w-0 opacity-0"
                                        )}
                                    ></span>
                                </Link>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default Navbar;
