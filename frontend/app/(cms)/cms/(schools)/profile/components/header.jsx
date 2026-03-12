"use client";
import { useEffect, useState } from "react";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Home } from "lucide-react";

import Image from "next/image";
import Link from "next/link";

import coverImage from "@/public/images/other/image-cover.png"
import noLogo from "@/public/images/other/no-logo.png"
import schoolLogo from "@/public/images/logo/logo-parabek.png"

import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import User from "@/public/images/avatar/user.png";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
const Header = ({ school }) => {
    const location = usePathname();
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isImageOpen) {
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setTimeout(() => setIsVisible(false), 50);
        }
    }, [isImageOpen]);

    const openImage = (image) => {
        setSelectedImage(image);
        setIsImageOpen(true);
    };

    const closeModal = () => {
        setTimeout(() => {
            setIsVisible(false);
        }, 50);
        setIsImageOpen(false)
    };

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>
                    <Home className="h-4 w-4" />
                </BreadcrumbItem>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>School</BreadcrumbItem>
                <BreadcrumbItem>Profile</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6 rounded-t-2xl ">
                <CardContent className="p-0">
                    <div className="relative h-[200px] lg:h-[296px] rounded-t-2xl w-full object-cover bg-no-repeat"
                        style={{ backgroundImage: `url(${coverImage.src})`, backgroundSize: `100%`, backgroundPosition: `center` }}
                    >
                        <div className="flex items-center gap-4 absolute ltr:left-10 rtl:right-10 -bottom-2 lg:-bottom-8">
                            <div className="h-40 w-40 rounded-full bg-black/80 overflow-hidden border border-blue-300">
                                <Image
                                    src={noLogo}
                                    alt="Logo Sekolah"
                                    className="h-fit w-full object-cover cursor-pointer"
                                    onClick={() => openImage(noLogo.src)}
                                />
                            </div>
                            <div>
                                <div className="text-xl lg:text-2xl font-semibold text-primary-foreground mb-1">{school.school_name}</div>
                                <div className="text-lg lg:text-xl font-medium text-default-100 dark:text-default-900 pb-1.5">{school?.foundation?.name}</div>
                            </div>
                        </div>
                        <Button asChild className="absolute bottom-5 ltr:right-6 rtl:left-6 rounded px-5 hidden lg:flex" size="sm">
                            <Link href="/cms/profile/edit">
                                <Icon className="w-4 h-4 ltr:mr-1 rtl:ml-1" icon="heroicons:pencil-square" />
                                Edit
                            </Link>
                        </Button>
                    </div>
                    <div className="flex flex-wrap justify-end gap-4 lg:gap-8 pt-7 lg:pt-5 pb-4 px-6">
                        {
                            [
                                {
                                    title: "Overview",
                                    link: "/user-profile"
                                },
                                {
                                    title: "Documents",
                                    link: "/user-profile/documents"
                                },
                                {
                                    title: "Activity",
                                    link: "/user-profile/activity"
                                },
                                {
                                    title: "Settings",
                                    link: "/user-profile/settings"
                                },
                            ].map((item, index) => (
                                <Link
                                    key={`user-profile-link-${index}`}
                                    href={item.link}
                                    className={cn("text-sm font-semibold text-default-500 hover:text-primary relative lg:before:absolute before:-bottom-4 before:left-0 before:w-full lg:before:h-[1px] before:bg-transparent", {
                                        "text-primary lg:before:bg-primary": location === item.link
                                    })}
                                >{item.title}</Link>
                            ))
                        }
                    </div>
                </CardContent>
            </Card>
            {isImageOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[99992] transition-opacity transition-scale duration-500 ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                >
                    <div
                        className={`relative transform transition-all duration-500 cursor-pointer ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                            }`}
                    >
                        <img src={selectedImage} alt="Fullscreen" className="max-w-full max-h-screen rounded-lg" />
                        <Button
                            className="absolute w-7 h-7 top-2 right-2 text-white bg-red-500/75 cursor-pointer rounded-full p-0.5 transition-transform duration-200 hover:scale-110"
                            onClick={closeModal}
                        >
                            <Icon icon="typcn:times-outline" className="w-6 h-6 cursor-pointer" />
                        </Button>
                    </div>
                </div>
            )}
        </Fragment>
    );
};

export default Header;