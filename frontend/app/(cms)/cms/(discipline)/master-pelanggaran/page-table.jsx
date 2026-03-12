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
import { Icon } from "@iconify/react";

import InputModal from "./components/modal/input.jsx"
import { createColumns } from "./components/columns";
import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTable } from "@/components/table/data-table";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import { showToast } from "@/components/customize/toast";
import ConfirmationDialog from "@/components/confirmation-dialog"

import Students from "@api/students.js";

import enums from "@/lib/constant/enum"
import { getTableFilterOptions } from "@/lib/utils";

import { useCmsUserSchool } from "@/provider/cms.school.provider";

export default function ViolationMasterListTable() {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [sorting, setSorting] = useState([]);
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState({});
    const [columnFilters, setColumnFilters] = useState([]);
    const [serverFilters, setServerFilters] = useState({});
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [violationMasterId, setViolationMasterId] = useState(false);
    const { school } = useCmsUserSchool();

    const onEdit = async (rowId) => {
        try {
            setSelectedRow(rowId);
            setModalOpen(true);
            setIsEdit(true);
        }
        catch (error) {
            console.error("Failed to edit data:", error);
            showToast.error("Failed to edit data. Please try again.");
        }
    }

    const onCloseModal = () => {
        setModalOpen(false);
        setSelectedRow(null);
    }

    const fetchData = async () => {
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Students.violation.master.lists({
                page: page + 1,
                limit: pageSize,
                search: search,
                ...serverFilters,
                sort,
            });

            setData(result?.data?.item ?? []);
            setTotal(result?.data?.meta?.total_items ?? 0);
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters]);

    const handleOpenConfirmDialog = (violation_master_id) => {
        setViolationMasterId(violation_master_id)
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setViolationMasterId('')
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        try {
            const response = await Students.violation.master.delete(violationMasterId)

            if (response.success) {
                setLoading(false)
                await fetchData();
            } else {
                showToast("error", response.message);
            }

        } catch (error) {
            console.error("Failed to delete master violation", error);
        }
    }

    const columns = createColumns({ onEdit, handleOpenConfirmDialog });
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
            rowSelection,
            columnFilters,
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
            column: "category",
            title: "Kategori Pelanggaran",
            options: getTableFilterOptions(enums.violationsCategory)
        },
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
            <CardHeader className="flex-row items-center space-x-0 space-y-0 mb-4">
                <CardTitle className="flex-1">Data Master Pelanggaran</CardTitle>
                <Button
                    onClick={() => {
                        setModalOpen(true)
                        setIsEdit(false);
                    }}
                    className="flex-none border-warning/50 text-default-600 h-9 text-xs font-medium ml-2"
                    variant="outline"
                    color="warning"
                >
                    <Icon
                        icon="heroicons:plus"
                        className="w-3.5 h-3.5 ltr:mr-0.5 rtl:ml-0.5"
                    />
                    Add New
                </Button>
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
                        table={table}
                        stickyFirst={true} />
                    <DataTablePagination table={table} />
                </div>
            </CardContent>
            <InputModal
                isOpen={modalOpen}
                isEdit={isEdit}
                onClose={onCloseModal}
                data={selectedRow}
            />
            <ConfirmationDialog
                open={openConfirmDialog}
                onConfirm={onConfirmDialog}
                onClose={onCloseConfirmDialog}
                toastMessage={`Sukses menghapus Master Pelanggaran`}
                description={`Apakah kamu yakin untuk menghapus Master Pelanggaran ini?`}
            />
        </Fragment>
    );
}
