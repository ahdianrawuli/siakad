"use client"
import { Fragment, useState } from "react"

import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

import ReportStudentEdit from "./page-table"

const Page = ({ params }) => {
    const { id, studentid } = params;

    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    return (
        <Fragment>
            <Card className="mt-6">
                <CardContent className="p-0">
                    <ReportStudentEdit
                        classId={id}
                        studentId={studentid}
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
