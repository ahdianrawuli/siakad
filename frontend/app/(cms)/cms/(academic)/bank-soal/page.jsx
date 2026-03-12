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

import QuestionBankListTable from "./page-table"

const Page = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Bank Soal</BreadcrumbItem>
                <BreadcrumbItem>Lists Data</BreadcrumbItem>
            </Breadcrumbs>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <QuestionBankListTable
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
