"use client";

import { Icon } from "@iconify/react";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import StudentPaymentPage from "../components/payment"

import { useStudentRegistration } from "@/provider/student.registrations.provider";


const PaymentPage = () => {
    const { registration } = useStudentRegistration();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-row">
                <div className="flex-items border-2 border-white rounded-full p-2 bg-white text-success">
                    <Icon icon="hugeicons:payment-01" className="w-6 h-6" />
                </div>
                <div className="flex py-1 bg-success rounded-lg w-full ms-[-25px] z-[-1]">
                    <div className="flex ps-9 w-full">
                        <Breadcrumbs className="inline-flex items-center">
                            <BreadcrumbItem className="text-white">Step 1 :</BreadcrumbItem>
                            <BreadcrumbItem>Pembayaran Pendaftaran</BreadcrumbItem>
                        </Breadcrumbs>
                    </div>
                </div>
            </div>
            <StudentPaymentPage registration={registration} />
        </div>
    )
}

export default PaymentPage;