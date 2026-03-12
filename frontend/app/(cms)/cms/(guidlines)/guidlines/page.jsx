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
import GuidlinesListTable from "./page-table"
import InputModal from "./components/modal/input"

const Page = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Guidlines</BreadcrumbItem>
                <BreadcrumbItem>Lists Data</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6">
                <CardHeader className="flex-row items-center border-none mb-0">
                    <CardTitle className="flex-1 text-xl font-medium text-default-900">Guidlines Overview</CardTitle>
                    <Button
                        className="flex-none border-default-300 text-default-600 h-9 text-xs font-medium"
                        variant="outline"
                    >
                        <Icon icon="heroicons:funnel" className="w-3.5 h-3.5 ltr:mr-0.5 rtl:ml-0.5" />
                        Filter
                    </Button>
                    <Button
                        onClick={() => {
                            setModalOpen(true)
                            setSelectedRow(null)
                            setIsEdit(false);
                        }}
                        className="flex-none border-warning/50 text-default-600 h-9 text-xs font-medium ml-2"
                        variant="outline"
                        color="warning"
                    >
                        <Icon
                            icon="heroicons:plus"
                            className="w-3.5 h-3.5 ltr:mr-0.5 rtl:ml-0.5"
                        />
                        Add New
                    </Button>
                </CardHeader>
                <CardContent className="pt-0 px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        <SummaryPageView />
                    </div>
                </CardContent>
            </Card>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <GuidlinesListTable
                        onEdit={(rowData) => {
                            setSelectedRow(rowData);
                            setModalOpen(true);
                            setIsEdit(true);
                        }}
                        onClose={() => setModalOpen(false)}
                    />
                </CardContent>
            </Card>
            <InputModal
                isOpen={modalOpen}
                isEdit={isEdit}
                onClose={() => {
                    setModalOpen(false);
                    setSelectedRow(null);
                }}
                data={selectedRow}
            />
        </Fragment>
    )

};

export default Page;
