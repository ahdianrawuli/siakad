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
import InputModal from "./components/modal/input.jsx"
import { showToast } from "@/components/customize/toast";
import ConfirmationDialog from "@/components/confirmation-dialog"

import { getTableFilterOptions } from "@/lib/utils";
import enums from "@/lib/constant/enum"
import { userAuthStore } from "@/store/auth.store";
import { useLoadingStore } from "@/store";
import Students from "@api/students";

export default function AchievementsListTable({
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
    const [selectedRow, setSelectedRow] = useState(null);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [statusUpdated, setStatusUpdated] = useState();
    const [achievementId, setAchievementId] = useState(false);
    const [confirmDescription, setConfirmDescription] = useState('')
    const [todoAction, setTodoAction] = useState('')
    const [buttonText, setButtonText] = useState('')
    const [toastMessage, setToastMessage] = useState('')

    const user = userAuthStore((state) => state.user);
    const { setLoading } = useLoadingStore();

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

                const result = await Students.achievements.lists({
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
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters]);

    const handleOpenConfirmDialog = (todo, achievement_id) => {
        setTodoAction(todo)
        if (todo === 'delete') {
            setConfirmDescription('Tindakan ini tidak dapat dikembalikan. Tindakan ini akan menghapus prestasi siswa ini dan menghapus dari server secara permanen.')
            setButtonText('Hapus')
            setToastMessage('Sukses menghapus prestasi siswa ini.')
        }

        setAchievementId(achievement_id)
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setAchievementId('')
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        try {
            setLoading(true);

            let response = {};

            if (todoAction === "delete") {
                response = await Students.achievements.delete(achievementId);
            }

            if (response.success) {
                setTimeout(() => {
                    setLoading(false);
                    window.location.reload();
                }, 1200);

            } else {
                setLoading(false);
                showToast("error", response.message || "Gagal menghapus data");
            }

        } catch (error) {
            console.error("Failed to delete:", error);
            setLoading(false);
            showToast("error", "Terjadi kesalahan, silahkan coba lagi");
        }
    };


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

    const filters = [
        {
            column: "level",
            title: "Tingkat Prestasi",
            options: getTableFilterOptions(enums.achievement.level),
        },
        {
            column: "category",
            title: "Kategori Prestasi",
            options: getTableFilterOptions(enums.achievement.category),
        },
        // {
        //     column: "date",
        //     title: "Bulan",
        //     options: getTableFilterOptions(enums.monthOptions),
        // }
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
                <CardTitle className="flex-1">Data Prestasi Table</CardTitle>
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
                onClose={onCloseModal}
                data={selectedRow}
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
