"use client";

import { Fragment, useEffect, useState, useRef } from "react";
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

export default function FacilityListTable({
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
    const [facilityId, setFacilityId] = useState("")
    const [confirmDescription, setConfirmDescription] = useState('')
    const [buttonText, setButtonText] = useState('')
    const [todoAction, setTodoAction] = useState('')
    const [toastMessage, setToastMessage] = useState('')
    const [isDocumentViewOpen, setIsDocumentViewOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [documentType, setDocumentType] = useState("");
    const [documentUrl, setDocumentUrl] = useState("");
    const [zoom, setZoom] = useState(1);
    const contentRef = useRef(null);
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
    const handleReset = () => setZoom(1);


    const user = userAuthStore((state) => state.user);
    // const { setLoading } = useLoadingStore();

    const fetchData = async () => {
        // setLoading(true)
        try {
            const sort = sorting[0]
                ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                : "";

            const result = await Schools.facility.lists({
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
            setConfirmDescription('Tindakan ini tidak dapat dikembalikan. Tindakan ini akan menghapus Sarana dan menghapus dari server secara permanen.')
            setButtonText('Hapus')
            setToastMessage('Sukses menghapus sarana ini .')
        }
        setFacilityId(role_id)
        setOpenConfirmDialog(true)
    }

    const onCloseConfirmDialog = () => {
        setFacilityId('')
        setOpenConfirmDialog(false)
    }

    const onConfirmDialog = async () => {
        // setLoading(true)
        try {
            let response = {}

            if (todoAction === 'delete') {
                response = await Schools.facility.delete(facilityId)
            }

            if (response.success) {
                // setLoading(false)

                await fetchData();
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error("Failed to delete sarana", error);
        }
    }

    const viewDocument = (row) => {
        const document = row?.image; // ambil file dari row, bukan data array

        if (!document) {
            showToast("error", "File tidak tersedia");
            return;
        }

        const fileType = (() => {
            if (/\.(jpeg|jpg|png|gif|webp)$/i.test(document)) return "image";
            if (/\.pdf$/i.test(document)) return "pdf";
            return "other";
        })();

        setDocumentType(fileType);
        setDocumentUrl(document);
        setIsDocumentViewOpen(true);
    };

    useEffect(() => {
        if (isDocumentViewOpen) {
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setTimeout(() => setIsVisible(false), 50);
        }
    }, [isDocumentViewOpen]);

    const closeModal = () => {
        setIsVisible(false);
        setTimeout(() => {
            setIsDocumentViewOpen(false);
            setZoom(1);
        }, 200);
    };

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;

        setTimeout(() => {
            el.scrollTo({
                left: (el.scrollWidth - el.clientWidth) / 2,
                top: (el.scrollHeight - el.clientHeight) / 2,
                behavior: "smooth",
            });
        }, 50);
    }, [zoom]);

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

    const columns = createColumns({ onEdit, handleOpenConfirmDialog, viewDocument });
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
        // {
        //     column: "gender",
        //     title: "Jenis Kelamin",
        //     options: getTableFilterOptions(enums.gender),
        // },
        // {
        //     column: "status",
        //     title: "Status",
        //     options: getTableFilterOptions(enums.status.staff),
        // },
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
                <CardTitle className="flex-1">Data Sarana dan Prasarana</CardTitle>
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
                data={selectedData}
                fetchData={fetchData}
                school={school}
            />
            {isDocumentViewOpen && (
                <div
                    className={`pointer-events-auto fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99992] transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}
                >
                    <div className="relative flex flex-col items-center">
                        <div className="relative overflow-auto h-[90vh] max-w-[90vw] border rounded-md bg-black bg-opacity-100">
                            <div
                                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                                className="transition-transform duration-300"
                            >
                                <img src={documentUrl} alt="Fullscreen" className="mx-auto h-[90vh]" />
                            </div>
                        </div>

                        <Button
                            className="absolute top-4 right-4 w-8 h-8 text-white bg-red-500 rounded-full p-0.5"
                            onClick={closeModal}
                        >
                            <Icon icon="typcn:times-outline" className="w-6 h-6" />
                        </Button>
                    </div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        <Button size="sm" onClick={handleZoomOut}>
                            <Icon icon="icon-park-outline:zoom-out" className="w-5 h-5" />
                        </Button>
                        <Button size="sm" onClick={handleReset}>
                            <Icon icon="mdi:restore" className="w-5 h-5" />
                        </Button>
                        <Button size="sm" onClick={handleZoomIn}>
                            <Icon icon="icon-park-outline:zoom-in" className="w-5 h-5" />
                        </Button>
                    </div>

                </div>
            )}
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
