"use client"
import { Fragment, useState } from "react"

import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import Rooms from "./components/rooms"

const Page = ({ params }) => {
    const { id } = params;

    const [, setModalOpen] = useState(false);
    const [, setIsEdit] = useState(false);
    const [, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Asrama</BreadcrumbItem>
                <BreadcrumbItem>Kamar</BreadcrumbItem>
                <BreadcrumbItem>Edit</BreadcrumbItem>
            </Breadcrumbs>
            <Rooms dormitoryId={id} />
        </Fragment>
    )

};

export default Page;
