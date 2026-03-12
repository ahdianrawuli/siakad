"use client";

import { Fragment, useEffect, useState } from "react";
import {
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";

import { createColumns } from "./components/columns";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/table/data-table";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTablePagination } from "@/components/table/data-table-pagination";

import { getTableFilterOptions } from "@/lib/utils";
import enums from "@/lib/constant/enum"
import { userAuthStore } from "@/store/auth.store";
import { useLoadingStore } from "@/store";
import Students from "@api/students";

export default function ParentsListTable({
    onEdit,
}) {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [sorting, setSorting] = useState([]);
    const [columnVisibility, setColumnVisibility] = useState({});
    const [columnFilters, setColumnFilters] = useState([]);
    const [rowSelection, setRowSelection] = useState({});
    const [serverFilters, setServerFilters] = useState({});
    const [filterGroupJob, setFilterGroupJob] = useState([])
    const user = userAuthStore((state) => state.user);
    const { setLoading } = useLoadingStore();

    const getGroupJob = async () => {
        try {
            const respGroup = await Students.parents.groupby({
                by: "job"
            })

            if (respGroup.success) {
                let groupsJob = respGroup?.data.map((group) => ({
                    label: group.job,
                    value: group.job
                }))

                setFilterGroupJob(groupsJob)
            }
        } catch (error) {
            console.error('Error Get Group Job : ', error)
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            try {
                const sort = sorting
                    .map((item) => {
                        const fixedId = item.id.replace("_", ".");
                        return `${fixedId}:${item.desc ? "desc" : "asc"}`;
                    })
                    .join(",");

                const payload = {
                    schoolid: user.school_id,
                    page: page + 1,
                    limit: pageSize,
                    search: search,
                    sort: sort,
                    ...serverFilters,
                };

                if (!("relation" in serverFilters)) {
                    payload.relation = "father,mother";
                }

                const result = await Students.parents.lists(payload);

                setData(result?.data?.item ?? []);
                setTotal(result?.data?.meta?.total_items ?? 0);
                setLoading(false)
            } catch (err) {
                console.error("Error fetching data:", err);
            } finally {
                // setLoading(false);
            }
        };
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters]);

    useEffect(() => {
        getGroupJob();
    }, [])

    const columns = createColumns({ onEdit });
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
            column: "relation",
            title: "Hubungan",
            options: getTableFilterOptions(enums.parent.relationship),
        },
        {
            column: "education",
            title: "Pendidikan",
            options: getTableFilterOptions(enums.education),
        },
        {
            column: "job",
            title: "Pekerjaan",
            options: filterGroupJob
        }
    ];

    const handleFilterChange = (column, value) => {
        setServerFilters((prev) => {
            const newFilters = { ...prev, [column]: value };
            if (value === "" || value === null) {
                delete newFilters[column];
            }
            return newFilters;
        });
        setPage(0);
    };

    return (
        <Fragment>
            <CardHeader>
                <CardTitle>Data Parents Table</CardTitle>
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
        </Fragment>
    );
}
