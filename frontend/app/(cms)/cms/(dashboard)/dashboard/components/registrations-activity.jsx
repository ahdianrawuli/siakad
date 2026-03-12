"use client";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline, TimelineItem, TimelineContent, TimelineDot, TimelineConnector, TimelineSeparator, } from "@/components/ui/timeline";

import { cn, timeAgo } from "@/lib/utils"

import Students from "@api/students"

const RegistrationsActivity = ({ school }) => {
    const [histories, setHistories] = useState([]);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const resp = await Students.registration.history();
                if (resp.success) {
                    setHistories(resp?.data || []);
                }
            } catch (error) {
                console.error('Error School Summary : ', error)
            }
        }
        fetchActivity();
    }, [])

    return (
        <div className="col-span-12">
            <Card className="h-[1005px]">
                <CardHeader className="mb-0 border-none flex-row flex-wrap items-center justify-between gap-4">
                    <CardTitle className="whitespace-nowrap">Aktifitas Registrasi Terbaru</CardTitle>
                </CardHeader>
                <CardContent className="px-4 pt-0 pb-2">
                    <div className="max-w-md">
                        {histories.length > 0 ? (
                            <Timeline>
                                {histories.map((history, i) => {
                                    const content = history.content || {};

                                    let border = i + 1 === histories.length ? "last:border-0" : "border-b border-gray-200";
                                    let icon = "";
                                    let color = "text-gray-500";
                                    let created = "";
                                    if (history?.channel === "STUDENT") {
                                        if (history?.method === "REGISTRATION") {
                                            icon = "material-symbols:app-registration-outline";
                                            color = "text-blue-500";
                                        } else if (history?.method === "VALIDATION") {
                                            icon = "hugeicons:validation-approval";
                                            color = "text-yellow-500";
                                        } else if (history?.method === "APPROVAL") {
                                            icon = "mdi:approval";
                                            color = "text-green-600";
                                        }
                                    } else if (history?.channel === "PAYMENT") {
                                        if (history?.method === "RECEIVED") {
                                            icon = "streamline-ultimate:cash-payment-bill";
                                            color = "text-emerald-500";
                                        } else if (history?.method === "APPROVAL") {
                                            icon = "hugeicons:payment-success-02";
                                            color = "text-green-700";
                                        } else if (history?.method === "VALIDATION") {
                                            icon = "streamline-freehand:check-payment-sign";
                                            color = "text-orange-500";
                                        }
                                    } else if (history?.channel === "DOCUMENT") {
                                        if (history?.method === "RECEIVED") {
                                            icon = "heroicons:document-text";
                                            color = "text-orange-700";
                                        } else if (history?.method === "APPROVAL") {
                                            icon = "heroicons:document-check";
                                            color = "text-amber-500";
                                            created = history?.created
                                        }
                                    }

                                    return (
                                        <TimelineItem key={i} className="pb-3">
                                            <TimelineSeparator>
                                                <TimelineDot variant="ghost">
                                                    <Icon icon={icon} className={cn(color, "w-6 h-6")} />
                                                </TimelineDot>
                                                <TimelineConnector />
                                            </TimelineSeparator>
                                            <TimelineContent>
                                                <div className={`pb-2 ${border}`}>
                                                    <div className="md:flex gap-4 h-[40px]">
                                                        <div className="grow">
                                                            <h5 className="font-bold text-default-700 uppercase">
                                                                {history.title}
                                                            </h5>
                                                        </div>
                                                        <div className="text-default-400 text-xs md:min-w-[90px] md:max-w-[120px] md:text-right">
                                                            {timeAgo(history?.created_at)}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-default-500 mt-1">
                                                            {content?.subtitle} {created && `Oleh ${created}`}
                                                        </p>
                                                        <p className="italic">
                                                            <span className="text-gray-500">{content?.name} {"( NISN : "} {content?.nisn} {")"}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </TimelineContent>
                                        </TimelineItem>
                                    )
                                })}
                            </Timeline>
                        ) : (
                            <div className="text-base text-gray-500 text-center italic font-semibold py-24">
                                Belum ada aktifitas
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )

}

export default RegistrationsActivity;