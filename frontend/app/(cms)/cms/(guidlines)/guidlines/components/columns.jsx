"use client";
import React from "react";

import { Checkbox } from "@/components/ui/checkbox";

import { DataTableColumnHeader } from "./data-table-column-header";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";

import ViewDetail from "./modal/view"

export const createColumns = ({ onEdit }) => [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
                className="translate-y-0.5"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
                className="translate-y-0.5"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "id",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Task" />
        ),
        cell: ({ row }) => <div className="w-[80px]">{row.getValue("id")}</div>,
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "user_code",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Customer Code" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {row.getValue("user_code")}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "name",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Customer Name" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {row.getValue("name")}
                    </span>
                </div>
            );
        },
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: "email",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Email" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {row.original?.email ?? "-"}
                    </span>
                </div>
            );
        },
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: "handphone",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Handphone" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {row.original?.handphone ?? "-"}
                    </span>
                </div>
            );
        },
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Action" />
        ),
        cell: ({ row }) => {
            const detailView = {
                group: [
                    {
                        title: 'Data Santri',
                        rows: [
                            {
                                type: 'input',
                                label: 'Santri NIP',
                                value: row.original?.user_code,
                                col: 1
                            },
                            {
                                type: 'input',
                                label: 'Customer Name',
                                value: row.original?.name,
                                col: 3
                            },
                            {
                                type: 'input',
                                label: 'Email',
                                value: row.original?.email,
                                col: 3
                            },
                            {
                                type: 'input',
                                label: 'Handphone',
                                value: row.original?.handphone,
                                col: 3
                            },
                            {
                                type: 'input',
                                label: 'Tanggal Lahir',
                                value: row.original?.tanggal_lahir,
                                col: 2
                            },
                            {
                                type: 'input',
                                label: 'Kode Pos',
                                value: row.original?.postal_code,
                                col: 2
                            },
                            {
                                type: 'input',
                                label: 'Kecamatan',
                                value: row.original?.Kecamatan?.name,
                                col: 3
                            },
                            {
                                type: 'input',
                                label: 'Kabupaten',
                                value: row.original?.Kabupaten?.name,
                                col: 3
                            },
                            {
                                type: 'input',
                                label: 'Provinsi',
                                value: row.original?.Provinsi?.name,
                                col: 1
                            }
                        ]
                    }
                ]
            }

            return (
                <div className="flex gap-3 justify-center py-3 bg-background drop-shadow-sm">
                    <Button
                        size="icon"
                        variant="outline"
                        color="secondary"
                        className=" h-7 w-7"
                        onClick={() => onEdit(row.original)}
                    >
                        <Icon icon="heroicons:pencil" className=" h-4 w-4  " />
                    </Button>
                    <ViewDetail
                        data={row.original}
                        title={`Detail ${row?.original?.user_code}`}
                        description={`Detail information of Customer ${row.original?.user_code}`}
                        detailView={detailView}
                    />
                    <Button
                        size="icon"
                        variant="outline"
                        className=" h-7 w-7"
                        color="secondary"
                    >
                        <Icon icon="heroicons:trash" className=" h-4 w-4  " />
                    </Button>
                </div>
            )
        },
        enableSorting: false,
        enableHiding: false,
    },
];
