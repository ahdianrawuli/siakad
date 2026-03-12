"use client";
import React from "react";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";

import { formatDate, formatCurrency, ucwords } from "@/lib/utils"
import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum"

import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit }) => {
    const fields = [
        {
            key: "parent.name",
            title: "Nama",
            value: (row) => row.original?.parent?.name ?? "-",
            sorting: true,
            customCell: ({ row }) => (
                <div className="flex flex-col w-[180px]">
                    <FetchDataContainer
                        guardian={row.original}
                        variant="sheet"
                        trigger="text"
                        triggerText={row.original?.parent?.name ?? "-"}
                    />
                    <span className="text-sm text-gray-500">{`NIK: ${row.original?.parent?.nik ?? "-"}`}</span>
                </div>
            ),
        },
        {
            key: "student.name",
            title: "Santri",
            customCell: ({ row }) => (
                <div className="flex flex-col w-[180px]">
                    <span className="font-semibold">{row.original?.student?.name ?? "-"}</span>
                    <span className="text-sm text-gray-500">{`NISN: ${row.original?.student?.nisn ?? "-"}`}</span>
                </div>
            ),
            sorting: true
        },
        {
            key: "relation",
            title: "Hubungan",
            value: (row) => row.original?.relationship ? enums.parent.relationship[row?.original?.relationship] : "-",
            cellClass: "justify-center",
        },
        {
            key: "email",
            title: "Email",
            value: (row) => row.original?.parent?.email ?? "-",
        },
        {
            key: "phone_number",
            title: "No. Handphone",
            value: (row) => row.original?.parent?.phone_number ?? "-",
        },
        {
            key: "birth",
            title: (
                <div className="flex flex-col text-center">
                    <span>Tempat</span>
                    <span>Tanggal Lahir</span>
                </div>
            ),
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">{row.original?.parent?.place_of_birth ?? "-"}</span>
                    <span className="text-sm text-gray-500">{row.original?.parent?.date_of_birth ? formatDate(row.original?.parent?.date_of_birth) : "-"}</span>
                </div>
            ),
        },
        {
            key: "education",
            title: "Pendidikan",
            value: (row) => row.original?.parent?.education ? enums.education[row?.original?.parent?.education] : "-",
        },
        {
            key: "job",
            title: (
                <div className="flex flex-col text-center">
                    <span>Pekerjaan</span>
                    <span>Pendapatan</span>
                </div>
            ),
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">{row.original?.parent?.job ? enums.parent.occupations[row.original?.parent?.job] : "-"}</span>
                    <span className="text-sm text-gray-500">{row.original?.parent?.income_per_month ? enums.parent.incomeRanges[row.original?.parent?.income_per_month] : "-"}/bulan</span>
                </div>
            ),
        },
        {
            key: "address",
            title: "Alamat",
            value: (row) => (
                <div className="flex flex-col">
                    <span>{row.original?.parent?.address ?? "-"}</span>
                    <span>{`${row.original?.parent?.village?.name ? ucwords(row.original?.parent?.village?.name) : "-"}, ${row.original?.parent?.district?.name ? ucwords(row.original?.parent?.district?.name) : "-"}`}</span>
                    <span>{`${row.original?.parent?.city?.name ? ucwords(row.original?.parent?.city?.name) : "-"}, ${row.original?.parent?.province?.name ? ucwords(row.original?.parent?.province?.name) : "-"} - ${row.original?.parent?.postal_code ?? '-'}`}</span>
                </div>
            )
        },
        {
            key: "is_guardian",
            title: "Wali Santri",
            value: (row) => row.original?.is_guardian ? "YA" : "TIDAK",
            cellClass: "justify-center",
            type: 'badge',
            badgeColor: badges.booleanStatus,
            badgeVariant: 'outline'
        },
    ];

    const fieldColumns = fields.map(
        ({ key, title, value, sorting, cellClass, type, badgeColor, badgeVariant, customCell }) => ({
            accessorKey: key,
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={title}
                    className="text-center uppercase"
                />
            ),
            cell: ({ row }) => {
                if (customCell) {
                    return customCell({ row });
                }

                const val = value(row);

                return (
                    <div className={`flex gap-2 ${cellClass ?? ""}`}>
                        {type === "badge" ? (
                            <>
                                {row?.original?.[key]}
                                <Badge
                                    variant={badgeVariant ?? ""}
                                    color={badgeColor[row.original?.[key]] || "secondary"}
                                    className="py-1.5"
                                >
                                    {val.replace("_", " ")}
                                </Badge>
                            </>
                        ) : (
                            <span className="max-w-[500px] truncate font-medium">
                                {val}
                            </span>
                        )}
                    </div>
                );
            },
            filterFn: (row, id, filterValue) => {
                return filterValue.includes(value(row));
            },
            meta: { title },
            enableSorting: sorting ?? false,
        })
    );

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Action" />
        ),
        cell: ({ row }) => {
            return (<FetchDataContainer guardian={row.original} variant="sheet" />)
        },
        enableSorting: false,
        enableHiding: false,
    };

    return [
        ...fieldColumns,
        actionColumn,
    ];
};
