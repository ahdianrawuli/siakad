"use client";
import { useEffect, useState, useRef } from "react"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { showToast } from "@/components/customize/toast";

import { Icon } from "@iconify/react";
import { formatDate } from "@/lib/utils"
import Students from "@api/students"

import RegionReport from "../report/region";

import { useLoadingStore } from "@/store";

const generateDateRange = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const dates = [];
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        dates.push(new Date(d).toISOString().split("T")[0]);
    }
    return dates;
};

const groupByMonth = (dates) => {
    const monthNames = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    const groups = {};

    dates.forEach(dateStr => {
        const d = new Date(dateStr);
        const key = `${monthNames[d.getMonth()]} ${d.getFullYear()}`;

        if (!groups[key]) groups[key] = [];
        groups[key].push(dateStr);
    });

    const result = {};

    Object.keys(groups).forEach(key => {
        const sorted = groups[key].sort();
        result[key] = `${sorted[0]} s/d ${sorted[sorted.length - 1]}`;
    });

    return result;
}

const groupByWeek = (dates) => {
    if (dates.length === 0) return {};

    const parsed = dates.map(d => new Date(d)).sort((a, b) => a - b);
    const groups = {};

    const first = new Date(parsed[0]);
    const firstDay = first.getDay();
    const diffToMonday = firstDay === 0 ? -6 : 1 - firstDay;

    const firstMonday = new Date(first);
    firstMonday.setDate(first.getDate() + diffToMonday);

    parsed.forEach(d => {
        const diffDays = Math.floor((d - firstMonday) / (1000 * 60 * 60 * 24));
        const weekNumber = Math.floor(diffDays / 7) + 1;

        const key = `Minggu ke-${weekNumber}`;

        if (!groups[key]) groups[key] = [];
        groups[key].push(d.toISOString().split("T")[0]);
    });

    const result = {};

    Object.keys(groups).forEach(key => {
        const sorted = groups[key].sort();
        result[key] = `${sorted[0]} s/d ${sorted[sorted.length - 1]}`;
    });

    return result;
}

const getCurrentRangeKey = (ranges) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const [key, value] of Object.entries(ranges)) {
        const [start, end] = value.split(" s/d ");

        const startDate = new Date(start);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(end);
        endDate.setHours(23, 59, 59, 999);

        if (today >= startDate && today <= endDate) {
            return key;
        }
    }

    return null;
};

const isRangeAvailable = (rangeValue) => {
    if (!rangeValue) return false;

    const [start] = rangeValue.split(" s/d ");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startDate = new Date(start);
    startDate.setHours(0, 0, 0, 0);

    return today >= startDate;
};

const ReportRegistrations = ({ school }) => {
    const [filter, setFilter] = useState('daily');
    const [filterDateRanges, setFilterDateRanges] = useState('');
    const [summary, setSummary] = useState([]);
    const [filterGroups, setFilterGroups] = useState([]);

    const filterContainerRef = useRef(null);
    const buttonRefs = useRef({});

    const startDate = school?.ppdb?.in_period?.start_period;
    const endDate = school?.ppdb?.in_period?.end_period;

    const dateRange = startDate && endDate ? generateDateRange(startDate, endDate) : [];

    const { isLoading, setLoading } = useLoadingStore();

    const totalMale = summary.reduce(
        (acc, sum) => acc + Number(sum?.data?.LAKI_LAKI ?? 0),
        0
    );

    const totalFemale = summary.reduce(
        (acc, sum) => acc + Number(sum?.data?.PEREMPUAN ?? 0),
        0
    );

    const totalAll = totalMale + totalFemale;

    const getSummaryPath = async () => {
        setLoading(true);
        try {
            const response = await Students.registration.report.registration_path({
                filter, filterDateRanges
            })

            if (response.success) {
                setSummary(response?.data)
                setLoading(false);
            } else {
                showToast("error", "Gagal mengambil data ringkasan jalur pendaftaran", 1500);
                setLoading(false);
            }
        } catch (error) {
            console.error(error)
            setLoading(false);
        }
    }

    const monthGroups = groupByMonth(dateRange);
    const weekGroups = groupByWeek(dateRange);

    const handleChange = (value) => {
        if (value === 'weekly') {
            setFilterGroups(weekGroups)
        } else if (value === 'monthly') {
            setFilterGroups(monthGroups)
        } else {
            setFilterGroups([])
        }

        setFilterDateRanges('')
        setFilter(value)
    }

    const handleDateRanges = (value) => {
        setFilterDateRanges(value)
    }

    const exportReportRegistrationPathExcel = async () => {
        setLoading(true);
        try {
            const res = await Students.exports.by.registration_path({
                date_ranges: dateRange
            });

            if (!res) throw new Error("Gagal export data");

            const blob = new Blob([res.data], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download = `data-registrasi-${new Date().toISOString().split("T")[0]}.xlsx`;
            link.click();
            setLoading(false);
        } catch (error) {
            console.error("Error exporting report by registration path to Excel:", error);
            setLoading(false);
        }
    }

    const currentRangeKey = getCurrentRangeKey(filterGroups);

    useEffect(() => {
        getSummaryPath()
    }, [filter, filterDateRanges])

    useEffect(() => {
        if (
            filter === "weekly" &&
            currentRangeKey &&
            !filterDateRanges
        ) {
            const el = buttonRefs.current[currentRangeKey];
            if (el) {
                el.scrollIntoView({
                    behavior: "smooth",
                    inline: "center",
                    block: "nearest",
                });
            }
        }
    }, [filter, currentRangeKey, filterDateRanges]);

    return (
        <>
            <Card>
                <CardHeader className="mb-0 border-none flex-row flex-wrap items-center justify-between gap-4">
                    <CardTitle className="whitespace-nowrap">Registrasi Report</CardTitle>
                    <div className="flex mt-0">
                        <Button
                            onClick={exportReportRegistrationPathExcel}
                            className="flex-none border-warning/50 text-default-600 h-9 text-xs font-medium mr-2 mt-0"
                            variant="outline"
                            color="warning"
                        >
                            <Icon icon="file-icons:microsoft-excel" className="w-3.5 h-3.5 mr-2" />
                            Export Report
                        </Button>

                        <select
                            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            // value={formData.class}
                            onChange={(e) => handleChange(e.target.value)}
                        // disabled={loadingClass}
                        >
                            <option value="daily">Harian</option>
                            <option value="weekly">Mingguan</option>
                            <option value="monthly">Bulanan</option>
                            <option value="all">Semua</option>
                        </select>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    {summary && summary.length === 0 && !isLoading ? (
                        <div className="text-center py-8 text-gray-500">
                            Tidak ada data untuk ditampilkan.
                        </div>
                    ) : (
                        <>
                            <div
                                ref={filterContainerRef}
                                className="flex flex-row max-w-full overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
                            >
                                {filterGroups &&
                                    Object.keys(filterGroups).map((value, key) => {
                                        const rangeValue = filterGroups[value];
                                        const isActive =
                                            filterDateRanges
                                                ? filterDateRanges === rangeValue
                                                : currentRangeKey === value;

                                        const isAvailable = isRangeAvailable(rangeValue);

                                        return (
                                            <Button
                                                ref={(el) => (buttonRefs.current[value] = el)}
                                                key={`button-filter-${key}`}
                                                onClick={() => handleDateRanges(rangeValue)}
                                                disabled={!isAvailable}
                                                className={`flex-none snap-center h-9 text-xs font-medium ml-2 transition-all
                                            ${!isAvailable
                                                        ? "cursor-not-allowed text-default-600 border-gray-300"
                                                        : isActive
                                                            ? "border-primary scale-105 shadow-sm"
                                                            : "border-primary/40 text-default-600"
                                                    }`}
                                                variant={isActive ? "default" : "soft"}
                                                color="primary"
                                            >
                                                {value}
                                            </Button>
                                        );
                                    })
                                }
                            </div>
                            {(filterGroups && filterDateRanges) && (
                                <div className="px-2">
                                    <span className="font-semibold">Rentang Tanggal : </span>
                                    {formatDate(filterDateRanges.split(' s/d ')[0])} - {formatDate(filterDateRanges.split(' s/d ')[1])}</div>
                            )}
                            <div className="p-1">
                                <Table className="border-b border-gray-300">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>#</TableHead>
                                            <TableHead>JALUR PENDAFTARAN</TableHead>
                                            <TableHead><span className="block text-center">PUTRA</span></TableHead>
                                            <TableHead><span className="block text-center">PUTRI</span></TableHead>
                                            <TableHead><span className="block text-center">JUMLAH</span></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isLoading ? (
                                            Array.from({ length: ((summary?.length ?? 0) + 1) }).map((_, i, arr) => {
                                                const isLastRow = i === arr.length - 1;

                                                return (
                                                    <TableRow key={i}>
                                                        <TableCell>{!isLastRow && (<Skeleton className="h-4 w-6" />)}</TableCell>
                                                        <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                                                        <TableCell><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                                                        <TableCell><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                                                        <TableCell><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                                                    </TableRow>
                                                )
                                            })
                                        ) : (
                                            <>
                                                {summary.map((sum, index) => {
                                                    const total =
                                                        Number(sum?.data?.LAKI_LAKI ?? 0) +
                                                        Number(sum?.data?.PEREMPUAN ?? 0);

                                                    return (
                                                        <TableRow key={index}>
                                                            <TableCell>{index + 1}</TableCell>
                                                            <TableCell className="font-semibold">
                                                                {sum?.path?.name}
                                                            </TableCell>
                                                            <TableCell className="text-center">
                                                                {sum?.data?.LAKI_LAKI ?? 0}
                                                            </TableCell>
                                                            <TableCell className="text-center">
                                                                {sum?.data?.PEREMPUAN ?? 0}
                                                            </TableCell>
                                                            <TableCell className="text-center">
                                                                {total}
                                                            </TableCell>
                                                        </TableRow>
                                                    );
                                                })}

                                                <TableRow>
                                                    <TableCell />
                                                    <TableCell className="font-bold">TOTAL</TableCell>
                                                    <TableCell className="text-center font-bold">{totalMale}</TableCell>
                                                    <TableCell className="text-center font-bold">{totalFemale}</TableCell>
                                                    <TableCell className="text-center font-bold">{totalAll}</TableCell>
                                                </TableRow>
                                            </>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </>
                    )}

                </CardContent>
            </Card >
            <RegionReport school={school} />
        </>
    )
}

export default ReportRegistrations;