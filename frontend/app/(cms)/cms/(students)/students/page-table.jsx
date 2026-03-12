"use client";

import { Fragment, useEffect, useState, useRef } from "react";
import {
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";

import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/table/data-table";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTablePagination } from "@/components/table/data-table-pagination";

import { createColumns } from "./components/columns";
import { Input } from '@/components/ui/input';

import { getTableFilterOptions } from "@/lib/utils";
import enums from "@/lib/constant/enum"

import { useLoadingStore } from "@/store";
import Students from "@api/students";
import Classes from "@api/classes";
import Schools from "@api/schools";

export default function ParentsListTable({
    onEdit,
}) {
    // Data & Pagination state
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [sorting, setSorting] = useState([]);
    const [search, setSearch] = useState("");
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState({});
    const [columnFilters, setColumnFilters] = useState([]);
    const [serverFilters, setServerFilters] = useState({});
    const inputRefs = useRef({});

    const [filterProvinces, setFilterProvinces] = useState([]);
    const [filterCities, setFilterCities] = useState([]);
    const [filterEntryYears, setFilterEntryYears] = useState([]);
    const [filterClasses, setFilterClasses] = useState([]);
    const [filterDormitories, setFilterDormitories] = useState([]);

    // UI state
    const [selectedImage, setSelectedImage] = useState();
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const { setLoading } = useLoadingStore();

    const getGroupStudent = async () => {
        try {
            const respGroup = await Students.groupby({
                by: "province",
                status: "ACTIVE",

            });

            if (respGroup.success) {
                const groups = respGroup.data || [];

                const groupsProvinces =
                    groups
                        .find((item) => item.field === "province")
                        ?.data?.map((group) => ({
                            label: group.name || group.name,
                            value: group.province,
                        })) || [];

                setFilterProvinces(groupsProvinces);
            }
        } catch (error) {
            console.error("Error Get Group Job : ", error);
        }
    };

    const filterEntryYearOptions = async () => {
        try {
            const respGroup = await Students.groupby({
                by: "entry_year",
                status: "ACTIVE",
            });

            if (respGroup.success) {
                const groups = respGroup.data || [];

                const groupsEntryYears =
                    groups
                        .find((item) => item.field === "entry_year")
                        ?.data?.map((group) => ({
                            label: group.entry_year,
                            value: group.entry_year,
                        })) || [];

                setFilterEntryYears(groupsEntryYears);
            }
        } catch (error) {
            console.error("Error Get Group Entry Year : ", error);
        }
    };

    const filterClassesOptions = async () => {
        try {

            const respClass = await Classes.listsClass({
                page: 1,
                limit: 100,
                status: "ACTIVE",
            });

            let classes = respClass?.data?.item || [];

            const groupsClasses = classes.map((cls) => ({
                label: cls.class_name,
                value: cls.class_name,
            }));

            setFilterClasses(groupsClasses);
        } catch (error) {
            console.error("Error Get Group Classes : ", error);
        }
    };

    const filterDormitoryOptions = async () => {
        try {
            const respGroup = await Schools.dormitory.lists({
                page: 1,
                limit: 100,
            });

            let dormitories = respGroup?.data?.item || [];

            const groupsDormitories = dormitories.map((dorm) => ({
                label: dorm.name,
                value: dorm.name,
            }));

            setFilterDormitories(groupsDormitories);
        } catch (error) {
            console.error("Error Get Group Dormitory : ", error);
        }
    }

    const fetchData = async () => {
        setLoading(true)
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Students.lists({
                page: page + 1,
                limit: pageSize,
                status: "ACTIVE",
                search: search,
                ...serverFilters,
                sort,
            });

            setData(result?.data?.item ?? []);
            setTotal(result?.data?.meta?.total_items ?? 0);
            setLoading(false)
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    const handleFilterChange = async (column, value) => {
        if (column === "province") {
            const resGroupCity = await Students.groupby({
                by: "city",
                province: value,
                status: "ACTIVE",
            });

            if (resGroupCity.success) {
                const groups = resGroupCity.data || [];

                const groupsSchoolCities =
                    groups
                        .find((item) => item.field === "city")
                        ?.data?.map((group) => ({
                            label: group.name || group.name,
                            value: group.city,
                        })) || [];

                setFilterCities(groupsSchoolCities);
            }
        }

        setServerFilters((prev) => {
            const newFilters = { ...prev, [column]: value };
            if (value === "" || value === null) {
                delete newFilters[column];
            }
            return newFilters;
        });
        setPage(0);
    };

    useEffect(() => {
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters]);

    useEffect(() => {
        getGroupStudent();
        filterEntryYearOptions();
        filterClassesOptions();
        filterDormitoryOptions();
    }, []);

    const openImage = (image) => {
        setSelectedImage(image);
        setIsImageOpen(true);
    };

    const closeModal = () => {
        setTimeout(() => {
            setIsVisible(false);
        }, 50);
        setIsImageOpen(false);
    };

    useEffect(() => {
        if (isImageOpen) {
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setTimeout(() => setIsVisible(false), 50);
        }
    }, [isImageOpen]);

    const columns = createColumns({ onEdit, openImage });
    const table = useReactTable({
        data,
        columns,
        pageCount: Math.ceil(total / pageSize),
        manualPagination: true,
        manualSorting: true,
        manualFiltering: true,
        state: {
            sorting,
            columnVisibility,
            columnFilters,
            rowSelection,
            pagination: {
                pageIndex: page,
                pageSize: pageSize,
                from: page * pageSize + 1,
                to: Math.min((page + 1) * pageSize, total),
                total: total
            },
        },
        onPaginationChange: (updater) => {
            if (typeof updater === "function") {
                const newState = updater({ pageIndex: page, pageSize: pageSize });
                setPage(newState.pageIndex);
                setPageSize(newState.pageSize);
            } else {
                setPage(updater.pageIndex);
                setPageSize(updater.pageSize);
            }
        },
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnVisibilityChange: setColumnVisibility,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
    });

    const filters = [
        {
            column: "gender",
            title: "Jenis Kelamin",
            options: getTableFilterOptions(enums.gender),
        },
        {
            column: "entry_year",
            title: "Tahun Masuk",
            options: filterEntryYears,
        },
        {
            column: "class",
            title: "Kelas",
            options: filterClasses,
        },
        {
            column: "dormitory",
            title: "Asrama",
            options: filterDormitories,
        },
    ];

    const downloadTemplateImport = () => {
        // Implement the download logic here
    };

    const handleStudentImport = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Implement the import logic here
        }
    };

    return (
        <Fragment>
            <CardHeader className="flex-row items-center space-x-0 space-y-0 mb-4">
                <CardTitle className="flex-1">Data Students Table</CardTitle>
                <div className="">
                    <Button
                        // onClick={downloadTemplateImport}
                        className="flex-none text-default-600 h-9 text-xs font-medium ml-2"
                        variant="soft"
                        color="success"
                    >
                        <Icon icon="tabler:file-download" className="w-3.5 h-3.5 mr-2" />
                        Download Template Import Siswa
                    </Button>
                    <Button
                        // onClick={() => inputRefs.current?.click()}
                        className="flex-none border-success/50 text-default-600 h-9 text-xs font-medium ml-2"
                        variant="outline"
                        color="success"
                    >
                        <Icon icon="tabler:database-import" className="w-3.5 h-3.5 mr-2" />
                        Import Data Siswa
                    </Button>
                    <Input
                        ref={(el) => (inputRefs.current = el)}
                        type="file"
                        accept=".xlsx"
                        className="hidden"
                    // onChange={(e) => handleStudentImport(e)}
                    />
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <DataTableToolbar
                        table={table}
                        onSearch={setSearch}
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        serverFilters={serverFilters}
                    />
                    <DataTable
                        key={`${page}-${pageSize}-${search}`}
                        table={table}
                        stickyFirst={true}
                    />
                    <DataTablePagination table={table} />
                </div>
            </CardContent>
            {isImageOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[99992] transition-opacity transition-scale duration-500 ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                        }`}
                >
                    <div
                        className={`relative transform transition-all duration-500 cursor-pointer ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                            }`}
                    >
                        <img src={selectedImage} alt="Fullscreen" className="max-w-full max-h-screen rounded-lg" />
                        <Button
                            className="absolute w-7 h-7 top-2 right-2 text-white bg-red-500/75 cursor-pointer rounded-full p-0.5 transition-transform duration-200 hover:scale-110"
                            onClick={closeModal}
                        >
                            <Icon icon="typcn:times-outline" className="w-6 h-6 cursor-pointer" />
                        </Button>
                    </div>
                </div>
            )}
        </Fragment>
    );
}
