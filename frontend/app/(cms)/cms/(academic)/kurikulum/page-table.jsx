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

import InputModal from "./components/modal/input"
import { Button } from "@/components/ui/button";
import { createColumns } from "./components/columns";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTable } from "@/components/table/data-table";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import { getTableFilterOptions } from "@/lib/utils";
// import { useLoadingStore } from "@/store";
import ConfirmationDialog from "@/components/confirmation-dialog"

import { Icon } from "@iconify/react";

import Curriculum from "@api/curriculum";

import enums from "@/lib/constant/enum"
import { useCmsUserSchool } from "@/provider/cms.school.provider";

export default function CurriculumListTable() {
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
    // const { setLoading } = useLoadingStore();
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [statusUpdated, setStatusUpdated] = useState();
    const [curriculumId, setCurriculumId] = useState(false);
    const [confirmDescription, setConfirmDescription] = useState('')
    const [todoAction, setTodoAction] = useState('')
    const [buttonText, setButtonText] = useState('')
    const [toastMessage, setToastMessage] = useState('')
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
        // setLoading(true)
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Curriculum.lists({
                page: page + 1,
                limit: pageSize,
                search: search,
                ...serverFilters,
                sort,
            });

            setData(result?.data?.data ?? []);
            setTotal(result?.data?.pagination?.totalRecords ?? 0);
            // setLoading(false)
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters]);

    const handleOpenConfirmDialog = (todo, curriculum_id, statusUpdated) => {
        setTodoAction(todo)
        if (todo === 'update') {
            setConfirmDescription('Apakah kamu yakin merubah status kurikulum?')
            setButtonText('Ubah')
            setToastMessage(`Sukses memperbarui status Kurikulum menjadi ${!statusUpdated ? "Aktif" : "Not Aktif"}`)
        } else if (todo === 'delete') {
            setConfirmDescription('Tindakan ini tidak dapat dikembalikan. Tindakan ini akan menghapus Kurikulum dan menghapus dari server secara permanen.')
            setButtonText('Hapus')
            setToastMessage('Sukses menghapus kurikulum')
        }

        setCurriculumId(curriculum_id)
        setStatusUpdated(!statusUpdated ? true : false)
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setCurriculumId('')
        setStatusUpdated()
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        // setLoading(true)
        try {
            let response = {}

            if (todoAction === 'update') {
                response = await Curriculum.update({
                    curriculumId: curriculumId,
                    flagActive: statusUpdated
                });
            } else if (todoAction === 'delete') {
                response = await Curriculum.deleteCurriculum({ teacherIds: [curriculumId] });
            }

            if (response.success) {
                // setLoading(false)

                await fetchData();
            } else {
                showToast("error", response.message);
            }

        } catch (error) {
            console.error("Failed to change status:", error);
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
            column: "academicYear",
            title: "Tahun Ajaran",
            options: getTableFilterOptions(enums.academicYear),
        },
        {
            column: "grade",
            title: "Jenjang/Kelas",
            options: getTableFilterOptions(enums.class.grade[school?.level] ?? {}),
        },
        {
            column: "flagActive",
            title: "Status",
            options: getTableFilterOptions(enums.class.status),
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
                <CardTitle className="flex-1">Data Kurikulum Table</CardTitle>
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
                onClose={() => {
                    setModalOpen(false);
                    setSelectedRow(null);
                }}
                data={selectedRow}
                school={school}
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
