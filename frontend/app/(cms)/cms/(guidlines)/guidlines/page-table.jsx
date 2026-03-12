"use client";

import { Fragment, useEffect, useState } from "react";
import { createColumns } from "./components/columns";
import { DataTable } from "./components/data-table";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import Customers from "@api/customers";

export default function GuidlinesListTable({
    onEdit,
    onClose,
}) {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0); // pageIndex mulai dari 0
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await Customers.lists({
                    page: page + 1,
                    limit: pageSize, 
                    is_b2b: false,
                    str: search
                });

                setData(result?.data ?? []);
                setTotal(result?.totalitems ?? 0);
            } catch (err) {
                console.error("Error fetching data:", err);
            } finally {
                // setLoading(false);
            }
        };
        fetchData();
    }, [page, pageSize, search]);

    const table = {
        getState: () => ({
            pagination: {
                pageIndex: page,
                pageSize: pageSize,
            },
            data: {
                from: page * pageSize + 1,
                to: Math.min((page + 1) * pageSize, total),
                total: total
            }
        }),
        setPageIndex: setPage,
        setPageSize: (size) => {
            setPage(0);
            setPageSize(size);
        },
        previousPage: () => setPage((p) => Math.max(p - 1, 0)),
        nextPage: () => setPage((p) => (p + 1 < Math.ceil(total / pageSize) ? p + 1 : p)),
        getPageCount: () => Math.ceil(total / pageSize),
        getCanPreviousPage: () => page > 0,
        getCanNextPage: () => page + 1 < Math.ceil(total / pageSize),
        getFilteredRowModel: () => ({ rows: data }),
        getFilteredSelectedRowModel: () => ({ rows: [] }),
    };

    const columns = createColumns({ onEdit: onEdit });

    return (
        <Fragment>
            <CardHeader>
                <CardTitle>Data Guidlines Table</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <DataTableToolbar onSearch={setSearch} />
                    <DataTable
                        key={`${page}-${pageSize}-${search}`}
                        data={data}
                        columns={columns}
                    />
                    <DataTablePagination table={table} />
                </div>
            </CardContent>
        </Fragment>
    );
}
