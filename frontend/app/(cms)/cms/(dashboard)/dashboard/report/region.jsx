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
import { showToast } from "@/components/customize/toast";

import { Icon } from "@iconify/react";

import Students from "@api/students"
import { ucwords } from "@/lib/utils";

const getDataLength = (report) => {
    if (!report?.data) return 0;

    return Array.isArray(report.data)
        ? report.data.length
        : Object.keys(report.data).length;
};

const TableReport = ({ report, label, options, handleChange, maxLine }) => {
    return (
        <Card>
            <CardHeader className={`mb-0 border-none flex-row flex-wrap items-center justify-between gap-4 ${label !== 'KELURAHAN' ? 'space-y-0' : 'space-y-1.5 py-5'}`}>
                <CardTitle className="whitespace-nowrap">{ucwords(label)}</CardTitle>
                {options && (
                    <select
                        className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mt-0 w-52 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        onChange={(e) => handleChange(e.target.value, label)}
                        disabled={options.length === 0}
                    >
                        <option key={`filter-option-0`} value="">- Pilih {ucwords(label)} -</option>
                        {Object.keys(options).length > 0 && (
                            Object.keys(options).map((key, index) => {
                                const item = options[key];

                                if (item?.id === 'others') return null;
                                return (
                                    <option key={`filter-option-${key}`} value={item?.value}>{item.label}</option>
                                );
                            })
                        )}
                    </select>
                )}
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <Table className="border-b border-gray-300">
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-4 p-2 h-10">#</TableHead>
                            <TableHead className="p-2 h-10">{label}</TableHead>
                            <TableHead className="p-1 h-10"><span className="block text-center">PUTRA</span></TableHead>
                            <TableHead className="p-1 h-10"><span className="block text-center">PUTRI</span></TableHead>
                            <TableHead className="p-1 h-10"><span className="block text-center">JLH</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {report && Object.keys(report).length > 0 ? (
                            <>
                                {Object.keys(report?.data).map((key, index) => {
                                    const item = report?.data[key];

                                    return (
                                        <TableRow key={`row-report-${key}`}>
                                            <TableCell className="w-4 p-2">
                                                {index + 1}
                                            </TableCell>

                                            <TableCell className="p-2">
                                                <span
                                                    className={`block whitespace-normal break-words leading-tight
                                                            ${item.name?.length > 25
                                                            ? "text-xs"
                                                            : item.name?.length > 15
                                                                ? "text-sm"
                                                                : "text-default"
                                                        }
                                                    `}
                                                    title={item.name}
                                                >
                                                    {item.name && item.name.length > 30
                                                        ? `${item.name.slice(0, 27)}…`
                                                        : item.name
                                                    }
                                                </span>
                                            </TableCell>
                                            <TableCell className="p-1 text-center">{item.LAKI_LAKI ?? 0}</TableCell>
                                            <TableCell className="p-1 text-center">{item.PEREMPUAN ?? 0}</TableCell>
                                            <TableCell className="p-1 text-center">{item.total ?? 0}</TableCell>
                                        </TableRow>
                                    );
                                })}

                                {Object.keys(report?.data).length < maxLine &&
                                    Array.from({
                                        length: maxLine - Object.keys(report?.data).length,
                                    }).map((_, emptyIndex, arr) => {
                                        const isLastEmptyRow = emptyIndex === arr.length - 1;

                                        return (
                                            <TableRow
                                                key={`empty-row-${emptyIndex}`}
                                                className={isLastEmptyRow ? "" : "border-white"}
                                            >
                                                <TableCell className="p-2"><span className="block h-5">&nbsp;</span></TableCell>
                                                <TableCell className="p-2"><span className="block h-5">&nbsp;</span></TableCell>
                                                <TableCell className="p-2"><span className="block h-5">&nbsp;</span></TableCell>
                                                <TableCell className="p-2"><span className="block h-5">&nbsp;</span></TableCell>
                                                <TableCell className="p-2"><span className="block h-5">&nbsp;</span></TableCell>
                                            </TableRow>
                                        );
                                    })
                                }

                                <TableRow>
                                    <TableCell colSpan={2} className="w-4 p-2 font-bold">
                                        TOTAL
                                    </TableCell>
                                    <TableCell className="p-1 text-center font-bold">{report?.total?.LAKI_LAKI}</TableCell>
                                    <TableCell className="p-1 text-center font-bold">{report?.total?.PEREMPUAN}</TableCell>
                                    <TableCell className="p-1 text-center font-bold">{report?.total?.total}</TableCell>
                                </TableRow>

                            </>
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-gray-500">
                                    Tidak ada data tersedia
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

const RegionReport = ({ school }) => {
    const [provinceReport, setProvinceReport] = useState(null);
    const [cityReport, setCityReport] = useState(null);
    const [districtReport, setDistrictReport] = useState(null);
    const [villageReport, setVillageReport] = useState(null);

    const [provinceFilter, setProvinceFilter] = useState('');
    const [cityFilter, setCityFilter] = useState('');
    const [districtFilter, setDistrictFilter] = useState('');

    const [provinceOptions, setProvinceOptions] = useState([]);
    const [cityOptions, setCityOptions] = useState([]);
    const [districtOptions, setDistrictOptions] = useState([]);

    const [maxLine, setMaxLine] = useState({
        provinceCity: 10,
        districtVillage: 10,
    });

    const getRegionReports = async () => {
        try {
            const response = await Students.registration.report.region({
                ...(provinceFilter && { province: provinceFilter }),
                ...(cityFilter && { city: cityFilter }),
                ...(districtFilter && { district: districtFilter }),
            });

            if (response?.success) {
                const report = response.data;

                if (provinceOptions.length === 0) {
                    setProvinceOptions(Object.entries(report.province?.data ?? {}).map(([_, item]) => ({ value: item?.id ?? "0", label: item?.name ?? "-" })));
                }

                if (provinceOptions.length !== 0 && cityOptions.length === 0 && provinceFilter) {
                    setCityOptions(Object.entries(report.city?.data ?? {}).map(([_, item]) => ({ value: item?.id ?? "0", label: item?.name ?? "-" })));
                }

                if (provinceOptions.length !== 0 && cityOptions.length !== 0 && districtOptions.length === 0 && cityFilter) {
                    setDistrictOptions(Object.entries(report.district?.data ?? {}).map(([_, item]) => ({ value: item?.id ?? "0", label: item?.name ?? "-" })));
                }

                const provinceLength = getDataLength(report.province);
                const cityLength = getDataLength(report.city);

                const districtLength = getDataLength(report.district);
                const villageLength = getDataLength(report.village);

                setMaxLine({
                    provinceCity: Math.max(provinceLength, cityLength),
                    districtVillage: Math.max(districtLength, villageLength),
                });

                setProvinceReport(report.province);
                setCityReport(report.city);
                setDistrictReport(report.district);
                setVillageReport(report.village);
            } else {
                showToast("error", "Gagal mengambil data report region", 1500);
            }
        } catch (error) {
            console.error("Error fetching region reports:", error);
        }
    };

    useEffect(() => {
        if (school?.id) {
            getRegionReports();
        }
    }, [provinceFilter, cityFilter, districtFilter]);

    const handleChange = (value, type) => {
        if (type === 'PROVINSI') {
            setProvinceFilter(value);
            setCityFilter('');
            setDistrictFilter('');
            setCityOptions([]);
            setDistrictOptions([]);
        } else if (type === 'KOTA/KABUPATEN') {
            setCityFilter(value);
            setDistrictFilter('');
            setDistrictOptions([]);
        } else if (type === 'KECAMATAN') {
            setDistrictFilter(value);
        } else {
            setProvinceFilter('');
            setCityFilter('');
            setDistrictFilter('');
            setProvinceOptions([]);
            setCityOptions([]);
            setDistrictOptions([]);
        }
    }

    return (
        <>
            <Card className="mt-4">
                <CardHeader className="mb-0 border-none flex-row flex-wrap items-center justify-between gap-4">
                    <CardTitle className="whitespace-nowrap">Report Per Region</CardTitle>
                    <div className="flex mt-0">
                        {/* <Button
                            // onClick={exportReportRegistrationPathExcel}
                            className="flex-none border-warning/50 text-default-600 h-9 text-xs font-medium mr-2 mt-0"
                            variant="outline"
                            color="warning"
                        >
                            <Icon icon="file-icons:microsoft-excel" className="w-3.5 h-3.5 mr-2" />
                            Export Report Region
                        </Button> */}
                    </div>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-12 gap-4 mt-4">
                <div className="col-span-6">
                    <TableReport report={provinceReport} label="PROVINSI" options={provinceOptions} handleChange={handleChange} maxLine={maxLine?.provinceCity} />
                </div>
                <div className="col-span-6">
                    <TableReport report={cityReport} label="KOTA/KABUPATEN" options={cityOptions} handleChange={handleChange} maxLine={maxLine?.provinceCity} />
                </div>
                <div className="col-span-6">
                    <TableReport report={districtReport} label="KECAMATAN" options={districtOptions} handleChange={handleChange} maxLine={maxLine?.districtVillage} />
                </div>
                <div className="col-span-6">
                    <TableReport report={villageReport} label="KELURAHAN" handleChange={handleChange} maxLine={maxLine?.districtVillage} />
                </div>
            </div>
        </>
    )
}

export default RegionReport;