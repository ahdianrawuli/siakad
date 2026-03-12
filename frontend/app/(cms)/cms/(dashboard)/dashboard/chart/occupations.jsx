"use client";

import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const regions = {
    province: 'Provinsi',
    city: 'Kota/Kabupaten',
    district: 'Kecamatan',
    village: 'Kelurahan'
};

const OccupationChart = ({ summary, type }) => {
    const occupations = summary?.occupations || [];

    const labels = occupations.map((item) => item.job.replace(/_/g, " "));
    const series = occupations.map((item) => item.count);

    const chartOptions = {
        labels,
        legend: {
            show: true,
            position: "bottom",
            fontSize: "11px"
        },
        dataLabels: {
            enabled: true,
            formatter: (val, opts) => {
                const name = opts.w.globals.labels[opts.seriesIndex];
                return `${name}: ${val.toFixed(1)}%`;
            },
        },
        tooltip: {
            y: {
                formatter: (val) => `${val} Orang Tua`,
            },
        },
        plotOptions: {
            pie: {
                startAngle: 45,
                endAngle: 405,
                donut: { size: "30%" },
            },
        },
    };

    return (
        <div className="grid grid-cols-12 gap-4 pt-4">
            <div className="col-span-12 min-h-[412px] max-h-[412px]">
                <Card>
                    <CardHeader className="mb-0 border-none flex-row flex-wrap items-center justify-between gap-4">
                        <CardTitle className="whitespace-nowrap text-center w-full">
                            Ringkasan Registrasi per Pekerjaan
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex items-center justify-center min-h-[360px]">
                        {occupations.length > 0 ? (
                            <Chart options={chartOptions} series={series} type="donut" width="100%" height={335} />
                        ) : (
                            <div className="text-base text-gray-500 text-center italic font-semibold py-24">
                                Belum ada data
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default OccupationChart;