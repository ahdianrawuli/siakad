"use client"
import { Fragment, useState } from "react"

import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

import WaliListTable from "./page-table"

const Page = () => {
    const [, setModalOpen] = useState(false);
    const [, setIsEdit] = useState(false);
    const [, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Wali</BreadcrumbItem>
                <BreadcrumbItem>Lists Data</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <WaliListTable
                        onEdit={(rowData) => {
                            setSelectedRow(rowData);
                            setModalOpen(true);
                            setIsEdit(true);
                        }}
                    />
                </CardContent>
            </Card>
        </Fragment>
    )

};

export default Page;