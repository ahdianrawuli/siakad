"use client"
import { Fragment, useState } from "react"

import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { useCmsUserSchool } from "@/provider/cms.school.provider";
import PositionListTable from "./page-table"

const Page = () => {
    const [, setModalOpen] = useState(false);
    const [, setIsEdit] = useState(false);
    const [, setSelectedRow] = useState(null);

    const { school } = useCmsUserSchool();

    if (!school) return null;

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Sekolah</BreadcrumbItem>
                <BreadcrumbItem>Posisi Staff</BreadcrumbItem>
                <BreadcrumbItem>List Data</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <PositionListTable
                        school={school}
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