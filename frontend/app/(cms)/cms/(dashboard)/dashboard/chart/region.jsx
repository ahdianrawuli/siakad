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

const RegionChart = ({ summary, type }) => {
    const chartConfigs = ["province", "city", "district", "village"].map((type) => {
        const labels = summary?.[type]?.map((item) => item.name) || [];
        const series = summary?.[type]?.map((item) => item.count) || [];

        return {
            type,
            labels,
            series,
            options: {
                chart: { type: "pie" },
                labels,
                legend: {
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
                    y: { formatter: (val) => `${val} pendaftar` },
                },
            },
        };
    });

    return (
        <div className="grid grid-cols-12 gap-4">
            {chartConfigs.map((chart) => (
                <div key={chart.type} className="col-span-6 min-h-[412px] max-h-[412px]">
                    <Card>
                        <CardHeader className="mb-0 border-none flex-row flex-wrap items-center justify-between gap-4">
                            <CardTitle className="whitespace-nowrap text-center w-full">
                                Ringkasan Registrasi {regions?.[chart.type]}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 flex items-center justify-center min-h-[360px]">
                            {chart.series.length > 0 ? (
                                <Chart
                                    options={chart.options}
                                    series={chart.series}
                                    type="pie"
                                    width="100%"
                                    height={335}
                                />
                            ) : (
                                <div className="text-base text-gray-500 text-center italic font-semibold py-24">
                                    Belum ada data
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
    );
};

export default RegionChart;