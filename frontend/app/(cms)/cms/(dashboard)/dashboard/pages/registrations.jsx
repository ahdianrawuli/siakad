"use client"
import React, { useEffect, useState } from "react";

import ReportRegistrations from "../components/report-registrations.jsx";
import WeeklyChart from "../chart/weekly"
import RegionChart from "../chart/region"
import OccupationChart from "../chart/occupations"
import RegistrationsActivity from "../components/registrations-activity"

import Students from "@api/students";

const Registrations = ({ school }) => {
    const [registrationsSummary, setRegistrationsSummary] = useState({})

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await Students.registration.summary(school.id);
                if (result.success) {
                    const data = result?.data || {}
                    setRegistrationsSummary(data)
                }
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };
        fetchData();
    }, []);

    return (
        <>
            <div className="col-span-12 2xl:col-span-8 grid grid-cols-12 gap-4">
                <div className="col-span-12">
                    <ReportRegistrations summary={registrationsSummary?.registration_path} school={school} />
                </div>
                {/* <div className="col-span-12">
                    <RegionChart summary={registrationsSummary?.region_summary} type="pie" />
                </div> */}
            </div>
            <div className="col-span-12 2xl:col-span-4">
                <div className="col-span-12">
                    <RegistrationsActivity school={school} />
                </div>
                {/* <div className="col-span-12">
                    <OccupationChart summary={registrationsSummary} type="pie" />
                </div> */}
            </div>

        </>
    )
}

export default Registrations