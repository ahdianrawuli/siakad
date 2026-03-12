"use client";

import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const WeeklyChart = ({ summary }) => {

    // console.log('WEEKLY SUMMARY : ', summary)
    return (
        <div>MEONG</div>
    )
}

export default WeeklyChart;