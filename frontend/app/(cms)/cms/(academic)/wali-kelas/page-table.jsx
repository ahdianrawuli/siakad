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

export default function HomeroomListTable() {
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
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState();
    const [isVisible, setIsVisible] = useState(false);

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
                const sort = sorting
                    .map((item) => {
                        const fixedId = item.id.replace("_", ".");
                        return `${fixedId}:${item.desc ? "desc" : "asc"}`;
                    })
                    .join(",");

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
                <CardTitle className="flex-1">Data Wali Kelas Table</CardTitle>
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
                toastMessage={`Sukses menghapus Wali Kelas`}
                description={`Apakah kamu yakin ingin menghapus Wali Kelas?`}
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
