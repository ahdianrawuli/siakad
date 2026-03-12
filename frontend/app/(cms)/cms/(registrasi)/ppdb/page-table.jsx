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

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";

import { createColumns } from "./components/columns";
import InputModal from "./components/modal/input.jsx"

import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import ConfirmationDialog from "@/components/confirmation-dialog";
import { DataTable } from "@/components/table/data-table";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import { showToast } from "@/components/customize/toast";

import { useLoadingStore } from "@/store";
import Schools from "@api/schools"

export default function SchoolPpdbListTable({
    school
}) {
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
    const [selectedData, setSelectedData] = useState({});
    const [numberOfPeriods, setNumberOfPeriods] = useState(0);

    const [ppdbId, setPpdbId] = useState("");
    const [statusUpdated, setStatusUpdated] = useState("");
    const [todoAction, setTodoAction] = useState("");
    const [titleText, setTitleText] = useState("");
    const [confirmDescription, setConfirmDescription] = useState("");
    const [buttonText, setButtonText] = useState("");
    const [buttonText2, setButtonText2] = useState("");
    const [toastMessage, setToastMessage] = useState("");
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

    const { setLoading } = useLoadingStore();

    const onEdit = async (dataRow) => {
        try {
            setSelectedData(dataRow);
            setNumberOfPeriods(dataRow?.periods?.length)
            setModalOpen(true);
            setIsEdit(true);
        }
        catch (error) {
            console.error("Failed to edit data:", error);
            showToast("error", "Failed to edit data. Please try again.");
        }
    }

    const onCloseModal = () => {
        setModalOpen(false);
        setSelectedData({ school_id: school?.id });
        setNumberOfPeriods(0);
        setIsEdit(false);
    }

    const fetchData = async () => {
        setLoading(true)
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Schools.ppdb.lists({
                page: page + 1,
                limit: pageSize,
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

    useEffect(() => {
        fetchData();

        // if (!isEdit) {
        setSelectedData({
            school_id: school.id
        })
        // }
    }, [page, pageSize, search, sorting, serverFilters]);

    const confirmDialog = (todo, ppdb_id, statusUpdated) => {
        setTodoAction(todo);
        if (todo === "update") {
            setTitleText("Konfirmasi Mengubah Status");
            setConfirmDescription(
                `Apakah kamu yakin merubah status PPDB ini menjadi ACTIVE? Note: PPDB lain akan berubah menjadi BERAKHIR!`
            );
            setButtonText("Ubah");
            setButtonText2("Mengubah");
            setToastMessage(`Sukses memperbarui status PPDB menjadi ACTIVE`);
        }

        setPpdbId(ppdb_id);
        setStatusUpdated(!statusUpdated);
        setOpenConfirmDialog(true);
    };

    const handleOpen = {
        confirmDialog
    }

    const columns = createColumns({ onEdit, handleOpen });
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

    const onConfirmDialog = async () => {
        setLoading(true);
        try {
            let response = {};

            if (todoAction === "update") {
                response = await Schools.ppdb.set_active(ppdbId);
            }

            if (response.success) {
                await fetchData();
                setLoading(false);
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error("Failed to delete staff", error);
        }
    };

    const onCloseConfirmDialog = () => {
        setPpdbId("");
        setOpenConfirmDialog(false);
    };

    return (
        <Fragment>
            <CardHeader className="flex-row items-center border-none mb-0">
                <CardTitle className="flex-1">Data PPDB</CardTitle>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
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
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[196px]" align="end">
                        <DropdownMenuLabel className="text-center">Jumlah Gelombang / Period</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="focus:bg-primary/10 focus:text-primary cursor-pointer justify-center"
                            onClick={() => {
                                setModalOpen(true);
                                setIsEdit(false);
                                setNumberOfPeriods(1);
                            }}
                        >
                            1
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="focus:bg-primary/10 focus:text-primary cursor-pointer justify-center"
                            onClick={() => {
                                setModalOpen(true);
                                setIsEdit(false);
                                setNumberOfPeriods(2);
                            }}
                        >
                            2
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="focus:bg-primary/10 focus:text-primary cursor-pointer justify-center"
                            onClick={() => {
                                setModalOpen(true);
                                setIsEdit(false);
                                setNumberOfPeriods(3);
                            }}
                        >
                            3
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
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
                onCloseModal={onCloseModal}
                data={selectedData}
                onSubmit={fetchData}
                numberOfPeriods={numberOfPeriods}
            />
            <ConfirmationDialog
                open={openConfirmDialog}
                onConfirm={onConfirmDialog}
                onClose={onCloseConfirmDialog}
                titleText={titleText}
                description={confirmDescription}
                toastMessage={toastMessage}
                buttonText={buttonText}
                buttonText2={buttonText2}
            />
        </Fragment>
    );
}
