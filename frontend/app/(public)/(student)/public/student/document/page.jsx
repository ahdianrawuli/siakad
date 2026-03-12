"use client";

import { Icon } from "@iconify/react";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import StudentDocumentPage from "../components/document"

import { useStudentRegistration } from "@/provider/student.registrations.provider";

const DocumentPage = () => {
    const { registration } = useStudentRegistration();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-row">
                <div className="flex-items border-2 border-white rounded-full p-2 bg-white text-success">
                    <Icon icon="ep:document" className="w-6 h-6" />
                </div>
                <div className="flex py-1 bg-success rounded-lg w-full ms-[-25px] z-[-1]">
                    <div className="flex ps-9 w-full">
                        <Breadcrumbs className="inline-flex items-center">
                            <BreadcrumbItem className="text-white">Step 2 :</BreadcrumbItem>
                            <BreadcrumbItem>Dokumen</BreadcrumbItem>
                        </Breadcrumbs>
                    </div>
                </div>
            </div>
            <StudentDocumentPage registration={registration} />
        </div>
    )
}

export default DocumentPage;