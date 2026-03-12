"use client"
import React, { useEffect, useState } from "react";

import { Icon } from "@iconify/react";
import { Docs } from "@/components/svg";
import { Card } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { Fragment } from "react";

import Students from "@api/students";

const categorySummary = [
    {
        key: "registration_count",
        name: "Total Register",
        icon: "medical-icon:i-registration",
        color: "primary"
    },
    {
        key: "waiting_payment_count",
        name: "Menunggu Pembayaran",
        icon: "stash:payment-link",
        color: "info"
    },
    {
        key: "paid_count",
        name: "Sudah Bayar",
        icon: "mdi:cash-check",
        color: "destructive"
    },
    {
        key: "document_upload_count",
        name: "Menunggu Upload Dokumen",
        icon: "ci:file-upload",
        color: "success"
    },
    {
        key: "document_validated_count",
        name: "Dokumen sudah di validasi",
        icon: "hugeicons:document-validation",
        color: "warning"
    },
]

const RegistrationsCard = ({ school }) => {
    const [summary, setSummary] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await Students.registration.summary(school.id);
                if (result.success) {
                    const data = result?.data || {}
                    const dataSum = categorySummary.map((cat) => {
                        cat.count = data[cat.key]

                        return cat
                    })

                    setSummary(dataSum)
                }
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };
        fetchData();
    }, []);

    return (
        <Fragment>
            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-5 gap-3">
                {
                    summary.map(item => (
                        <Card key={item.key} className="rounded-lg px-2 py-6 flex flex-col items-center 2xl:min-w-[168px]">
                            <div>
                                <span className={`h-12 w-12 rounded-full flex justify-center items-center bg-${item.color}/10`}>
                                    <Icon icon={item.icon} className={`h-6 w-6 text-${item.color}`} />
                                </span>
                            </div>
                            <div className="mt-4 text-center">
                                <div className="text-base font-medium text-default-600 h-10 mb-5">{item.name}</div>
                                <div className={`text-3xl font-semibold text-${item.color} mt-1`}>{item.count ?? 0}</div>
                            </div>
                        </Card>
                    ))
                }
            </div>
        </Fragment>
    );
};

export default RegistrationsCard;