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

import { Button } from "@/components/ui/button";
import { createColumns } from "./components/columns";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/table/data-table";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import ConfirmationDialog from "@/components/confirmation-dialog";
import { showToast } from "@/components/customize/toast";
import InputModal from "./components/modal/input.jsx"

import { getTableFilterOptions } from "@/lib/utils";
import enums from "@/lib/constant/enum"

import { userAuthStore } from "@/store/auth.store";
// import { useLoadingStore } from "@/store";

import Schools from "@api/schools";

export default function PositionListTable({
    school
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
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false)
    const [selectedData, setSelectedData] = useState(null);
    const [staffId, setStaffId] = useState("")
    const [statusUpdated, setStatusUpdated] = useState('')
    const [confirmDescription, setConfirmDescription] = useState('')
    const [buttonText, setButtonText] = useState('')
    const [todoAction, setTodoAction] = useState('')
    const [toastMessage, setToastMessage] = useState('')

    const user = userAuthStore((state) => state.user);
    // const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        // setLoading(true)
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Schools.staff.position.lists({
                page: page + 1,
                limit: pageSize,
                search: search,
                ...serverFilters,
                sort,
            });

            setData(result?.data?.item ?? []);
            setTotal(result?.data?.meta?.total_items ?? 0);
            // setLoading(false)
        } catch (err) {
            console.error("Error fetching data:", err);
        }
        // finally {
        //     // setLoading(false);
        // }
    };

    useEffect(() => {
        fetchData();

        if (!isEdit) {
            setSelectedData({
                school_id: school.id
            })
        }
    }, [page, pageSize, search, sorting, serverFilters]);

    const handleOpenConfirmDialog = (todo, role_id) => {
        setTodoAction(todo)
        if (todo === 'delete') {
            setConfirmDescription('Tindakan ini tidak dapat dikembalikan. Tindakan ini akan menghapus Staff dan menghapus dari server secara permanen.')
            setButtonText('Hapus')
            setToastMessage('Sukses menghapus Posisi Staff.')
        }
        setStaffId(role_id)
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setStaffId('')
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        // setLoading(true)
        try {
            let response = {}

            if (todoAction === 'delete') {
                response = await Schools.staff.delete(staffId)
            }

            if (response.success) {
                // setLoading(false)

                await fetchData();
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error("Failed to delete staff", error);
        }
    }

    const onEdit = async (rowId) => {
        try {
            setSelectedData(rowId);
            setModalOpen(true);
            setIsEdit(true);
        }
        catch (error) {
            console.error("Failed to edit data:", error);
            showToast.error("Failed to edit data. Please try again.");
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

    return (
        <Fragment>
            <CardHeader className="flex-row items-center space-x-0 space-y-0 mb-4">
                <CardTitle className="flex-1">Data Master Posisi Staff Table</CardTitle>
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
                    />
                    <DataTable
                        key={`${page}-${pageSize}-${search}`}
                        table={table}
                        stickyFirst={true}
                    />
                    <DataTablePagination table={table} />
                </div>
            </CardContent>
            <InputModal
                isOpen={modalOpen}
                isEdit={isEdit}
                onClose={() => {
                    setModalOpen(false);
                    setSelectedData(null);
                }}
                data={selectedData}
                fetchData={fetchData}
            />
            <ConfirmationDialog
                open={openConfirmDialog}
                onConfirm={onConfirmDialog}
                onClose={onCloseConfirmDialog}
                description={confirmDescription}
                toastMessage={toastMessage}
                buttonText={buttonText}
            />
        </Fragment>
    );
}
