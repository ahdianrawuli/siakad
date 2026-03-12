"use client"
import { Fragment, useState } from "react"
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import StudentCard from "./components/student-card";

const Page = ({ params }) => {
    const { id } = params;

    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Kelas</BreadcrumbItem>
                <BreadcrumbItem>Lists Data</BreadcrumbItem>
                <BreadcrumbItem>Kelola Siswa</BreadcrumbItem>
            </Breadcrumbs>
            <StudentCard classId={id} />
        </Fragment>
    )

};

export default Page;
