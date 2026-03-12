"use client"
import { Fragment, useState } from "react"
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import StudentCard from "./components/page-students";

const Page = ({ params }) => {
    const { id } = params;

    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Ekstrakulikuler</BreadcrumbItem>
                <BreadcrumbItem>Lists Data</BreadcrumbItem>
                <BreadcrumbItem>Kelola Siswa</BreadcrumbItem>
            </Breadcrumbs>
            <StudentCard extracurricularId={id} />
        </Fragment>
    )

};

export default Page;
