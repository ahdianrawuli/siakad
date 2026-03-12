"use client"
import { Fragment, useState } from "react"

import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

import RolePermissions from "./components/role-permissions"

const Page = ({ params }) => {
    const { id } = params;

    const [, setModalOpen] = useState(false);
    const [, setIsEdit] = useState(false);
    const [, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Role</BreadcrumbItem>
                <BreadcrumbItem>Permissions</BreadcrumbItem>
                <BreadcrumbItem>Edit</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <RolePermissions roleId={id}/>
                </CardContent>
            </Card>
        </Fragment>
    )

};

export default Page;
