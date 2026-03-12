"use client"
import { Fragment, useState } from "react"

import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { useCmsUserSchool } from "@/provider/cms.school.provider";
import SchoolPpdbListTable from "./page-table"
import SchoolRegitrationPath from "./card-registration-path";

const Page = () => {
    const [, setModalOpen] = useState(false);

    const { school } = useCmsUserSchool();

    if (!school) return null;

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Registrasi</BreadcrumbItem>
                <BreadcrumbItem>PPDB</BreadcrumbItem>
                <BreadcrumbItem>Lists Data</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <SchoolRegitrationPath
                        school={school}
                    />
                </CardContent>
            </Card>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <SchoolPpdbListTable
                        onClose={() => setModalOpen(false)}
                        school={school}
                    />
                </CardContent>
            </Card>
        </Fragment>
    )

};

export default Page;
