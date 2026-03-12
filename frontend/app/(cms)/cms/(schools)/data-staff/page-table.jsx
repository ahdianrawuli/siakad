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

import { useLoadingStore } from "@/store";

import Schools from "@api/schools";

export default function StaffListTable({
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
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState();
    const [isVisible, setIsVisible] = useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false)
    const [selectedData, setSelectedData] = useState(null);
    const [staffId, setStaffId] = useState("")
    const [statusUpdated, setStatusUpdated] = useState('')
    const [confirmDescription, setConfirmDescription] = useState('')
    const [buttonText, setButtonText] = useState('')
    const [buttonText2, setButtonText2] = useState('')
    const [titleText, setTitleText] = useState('')
    const [todoAction, setTodoAction] = useState('')
    const [toastMessage, setToastMessage] = useState('')

    const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        setLoading(true)
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Schools.staff.lists({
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

        if (!isEdit) {
            setSelectedData({
                school_id: school.id
            })
        }
    }, [page, pageSize, search, sorting, serverFilters]);

    useEffect(() => {
        if (isImageOpen) {
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setTimeout(() => setIsVisible(false), 50);
        }
    }, [isImageOpen]);

    const openImage = (image) => {
        setSelectedImage(image);
        setIsImageOpen(true);
    };

    const closeModal = () => {
        setTimeout(() => {
            setIsVisible(false);
        }, 50);
        setIsImageOpen(false)
    };

    const handleOpenConfirmDialog = (todo, staff_id, statusUpdated) => {
        setTodoAction(todo)
        if (todo === 'delete') {
            setTitleText('Konfirmasi Menghapus Data')
            setConfirmDescription('Tindakan ini tidak dapat dikembalikan. Tindakan ini akan menghapus Staff dan menghapus dari server secara permanen.')
            setButtonText('Hapus')
            setButtonText2('Menghapus')
            setToastMessage('Sukses menghapus Staff.')
        } else if (todo === 'update') {
            setTitleText('Konfirmasi Mengubah Status')
            setConfirmDescription(`Apakah kamu yakin merubah status staf ini menjadi ${!statusUpdated ? "ACTIVE" : "INACTIVE"}`)
            setButtonText('Ubah')
            setToastMessage(`Sukses memperbarui status guru menjadi ${!statusUpdated ? "ACTIVE" : "INACTIVE"}`)
        }
        setStaffId(staff_id)
        setStatusUpdated(!statusUpdated ? "ACTIVE" : "INACTIVE")
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setStaffId('')
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        setLoading(true)
        try {
            let response = {}

            if (todoAction === 'delete') {
                response = await Schools.staff.delete(staffId)
            } else if (todoAction === 'update') {
                response = await Schools.staff.update(staffId, {
                    status: statusUpdated
                })
            }

            if (response.success) {
                await fetchData();
                setLoading(false)
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error("Failed to delete staff", error);
        }
    }

    const onEdit = async (staffSelected) => {
        try {
            setSelectedData(staffSelected);
            setModalOpen(true);
            setIsEdit(true);
        }
        catch (error) {
            console.error("Failed to edit data:", error);
            showToast.error("Failed to edit data. Please try again.");
        }
    }

    const columns = createColumns({ onEdit, openImage, handleOpenConfirmDialog });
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
            column: "status",
            title: "Status",
            options: getTableFilterOptions(enums.status.staff),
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
                <CardTitle className="flex-1">Data Staff Table</CardTitle>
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
                onClose={() => {
                    setModalOpen(false);
                    setSelectedData(null);
                }}
                school={school}
                data={selectedData}
                fetchData={fetchData}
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
            {isImageOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[99992] transition-opacity transition-scale duration-500 ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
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
