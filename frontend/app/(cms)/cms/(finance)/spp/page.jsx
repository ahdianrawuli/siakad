"use client"
import { Fragment, useState } from "react"

import { Button } from "@/components/ui/button";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { Icon } from "@iconify/react";

import SummaryPageView from "./page-summary"
import SPPListTable from "./page-table"

const Page = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Card className="mt-6">
                <CardHeader className="flex-row items-center border-none mb-0">
                    <CardTitle className="flex-1 text-xl font-medium text-default-900">SPP Overview</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        <SummaryPageView />
                    </div>
                </CardContent>
            </Card>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <SPPListTable
                        onEdit={(rowData) => {
                            setSelectedRow(rowData);
                            setModalOpen(true);
                            setIsEdit(true);
                        }}
                        onClose={() => setModalOpen(false)}
                    />
                </CardContent>
            </Card>
        </Fragment>
    )

};

export default Page;
