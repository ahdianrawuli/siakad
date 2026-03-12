"use client";

import {
    Stepper,
    Step,
    StepLabel,
    StepDescription,
} from "@/components/ui/steps";

import {
    Banknote,
    FileUp,
    IdCardLanyard
} from 'lucide-react';

import { useEffect, useState } from "react";

import { useStudentRegistration } from "@/provider/student.registrations.provider";

import StudentPaymentPage from "../components/payment"
import StudentDocumentPage from "../components/document"
import StudentResumePage from "../components/resume"
import RegistrationResultModal from "../components/modal/registration-result"

const ProgressPage = () => {
    const [current, setCurrent] = useState(0)
    const [stepPage, setStepPage] = useState(1)
    const { registration } = useStudentRegistration();
    const [isResultOpen, setIsResultOpen] = useState(false);

    const stepsProgress = [
        {
            label: "Step 1",
            description: "Pembayaran",
            icon: <Banknote />,
        },
        {
            label: "Step 2",
            description: "Upload Dokumen",
            icon: <FileUp />,
        },
        {
            label: "Step 3",
            description: "Download Kartu Ujian",
            icon: <IdCardLanyard />,
        },
    ];

    useEffect(() => {
        if (registration?.document) {
            if (registration?.invoice?.status === 'WAITING_PAYMENT') {
                setCurrent(0)
                setStepPage(1)
            } else if (registration?.invoice?.status !== 'WAITING_PAYMENT' && registration?.document.length !== 3) {
                setCurrent(1)
                setStepPage(2)
            } else if (registration?.document.length === 3) {
                setCurrent(2)
                setStepPage(3)
            }
        } else {
            setCurrent(0)
            setStepPage(1)
        }
    }, [registration, current, stepPage])

    useEffect(() => {
        if (registration?.student?.studentEntranceExam) {
            setIsResultOpen(true)
        }
    }, [registration])

    return (
        <div className="flex flex-col gap-3 sm:gap-5 px-3 sm:px-6 lg:px-0 py-3">
            <div className="w-full mx-auto max-w-full sm:max-w-3xl lg:max-w-5xl">
                <Stepper current={current} alternativeLabel size="xl">
                    {stepsProgress?.map((item, i) => {
                        const isCompleted = i < current;

                        return (
                            <Step
                                key={item.label}
                                icon={item.icon}
                                keepOriginalIconOnComplete
                            >
                                <StepLabel className="text-xs sm:text-sm md:text-base text-foreground mb-0.5">
                                    {item.label}
                                </StepLabel>
                                <StepDescription className="text-xs sm:text-sm md:text-base">{item.description}</StepDescription>
                            </Step>
                        )
                    })}
                </Stepper>
            </div>
            {stepPage === 1 ? (
                <StudentPaymentPage registration={registration} />
            ) : stepPage === 2 ? (
                <StudentDocumentPage registration={registration} />
            ) : (
                <StudentResumePage registration={registration} />
            )}
            <RegistrationResultModal
                isResultOpen={isResultOpen}
                setIsResultOpen={setIsResultOpen}
                registration={registration}
            />

        </div>
    )

}

export default ProgressPage;