"use client";
import { Fragment, useState } from "react"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

export default function ReportSettingPage() {

    return (
        <Fragment>
            <Card className="mt-6">
                <CardHeader className="flex-row items-center border-none mb-0">
                    <CardTitle className="flex-1 text-xl font-medium text-default-900">Setting Master Rapor</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        Setting Master                   </div>
                </CardContent>
            </Card>
        </Fragment>
    );
}