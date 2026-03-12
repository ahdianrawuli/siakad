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

import Classes from "@api/classes";
import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTable } from "@/components/table/data-table";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import { createColumns } from "./components/columns";
import InputModal from "./components/modal/input.jsx"
import ConfirmationDialog from "@/components/confirmation-dialog"

import { getTableFilterOptions } from "@/lib/utils";
import { Icon } from "@iconify/react";

import enums from "@/lib/constant/enum"
import { useCmsUserSchool } from "@/provider/cms.school.provider";

export default function EkstrakulikulerTeacherListTable() {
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
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false)
    const [homeroomId, setHomeroomId] = useState('')
    const { school } = useCmsUserSchool();

    const onEdit = async (rowId) => {
        try {
            setSelectedRow(rowId);
            setModalOpen(true);
            setIsEdit(true);
        }
        catch (error) {
            console.error("Failed to edit data:", error);
            toast.error("Failed to edit data. Please try again.");
        }
    }

    const onCloseModal = () => {
        setModalOpen(false);
        setSelectedRow(null);
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const sort = sorting[0]
                    ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                    : "";

                const result = await Classes.listsHomeroomTeacher({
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
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters]);

    const handleOpenConfirmDialog = (homeroom_id) => {
        setHomeroomId(homeroom_id)
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setHomeroomId('')
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        // setLoading(true)
        try {
            // const response = await Classes.deleteHomeroom(homeroom_id);

            if (response.success) {
                // setLoading(false)

                await fetchData();
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error("Failed to update status", error);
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
            column: "class_grade",
            title: "Jenjang/Kelas",
            options: getTableFilterOptions(enums.class.grade[school?.level] ?? {})
        },
        {
            column: "program_study",
            title: "Program Study",
            options: getTableFilterOptions(enums.class.programStudy),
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
                <CardTitle className="flex-1">Data Guru Ekstrakulikuler Table</CardTitle>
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
                toastMessage={`Sukses menghapus Guru Ekstrakulikuler`}
                description={`Apakah kamu yakin ingin menghapus Guru Ekstrakulikuler?`}
            />
        </Fragment>
    );
}
