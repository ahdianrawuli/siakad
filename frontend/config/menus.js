import { DashBoard, Users } from "@/components/svg";
import { GiTeacher } from "react-icons/gi";
import { RiPagesLine } from "react-icons/ri";
import { IoBookSharp } from "react-icons/io5";

export const menusConfig = {
    mainNav: [
        {
            title: "Dashboard",
            icon: DashBoard,
            href: "/cms/dashboard",
        },
    ],
    sidebarNav: {
        modern: [
            {
                title: "Dashboard",
                icon: DashBoard,
                href: "/cms/dashboard",
            },
        ],
        classic: [
            {
                isHeader: true,
                title: "menu",
            },
            {
                title: "Dashboard",
                icon: DashBoard,
                href: "/cms/dashboard",
            },
            {
                isHeader: true,
                title: "Data",
            },
            {
                title: "Teacher",
                icon: GiTeacher,
                href: "/cms/teacher",
            },
            {
                title: "Student",
                icon: RiPagesLine,
                href: "/cms/student"
            },
            {
                title: "Guidlines",
                icon: IoBookSharp,
                href: "/cms/guidlines"
            },
        ]
    },
};
