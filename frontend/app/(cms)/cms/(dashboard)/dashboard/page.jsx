"use client"
import React, { useEffect, useState } from "react";

import { userAuthStore } from "@/store/auth.store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import WelcomeBlock from "./components/welcome-block";
import RegistrationsCard from "./components/registrations";
import SchoolSummary from "./components/school-summary";
import Schedule from "./components/schedule";
import Registrations from "./pages/registrations";

import { useCmsUserSchool } from "@/provider/cms.school.provider";

const Page = () => {
    const { user, hydrated, accessToken } = userAuthStore();
    const { school } = useCmsUserSchool();

    if (!hydrated && !user && !accessToken) return null;
    if (!school) return null;

    return (
        <>
            <div className="text-2xl font-semibold">Dashboard</div>
            <div className="space-y-6">
                <div></div>
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 md:col-span-3 mt-10 md:mt-0">
                        <WelcomeBlock user={user} />
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <RegistrationsCard school={school} />
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-4">
                    <Registrations school={school} />

                    {/* <div className="col-span-12">
                            <Card>
                                <CardHeader className="mb-0 border-none flex-row flex-wrap items-center justify-between gap-4">
                                    <CardTitle className="whitespace-nowrap">Ringkasan Sekolah</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0">
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                                        <SchoolSummary school={school} />
                                    </div>
                                </CardContent>
                            </Card>
                        </div> */}
                </div>
            </div>
        </>
    );
};

export default Page;
