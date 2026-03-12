"use client";
import { Fragment, useState } from "react"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import SPPListTable from "./page-table";

export default function SppFeePage() {

    return (
        <Fragment>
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
    );
}