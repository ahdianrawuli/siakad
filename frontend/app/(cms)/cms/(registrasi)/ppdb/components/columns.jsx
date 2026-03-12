import { Icon } from "@iconify/react";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";

import { formatCurrency, formatDate, ucwords } from "@/lib/utils"
import { cn } from "@/lib/utils";
import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum";

import { Switch } from "@/components/ui/switch";

import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpen }) => {
    const fields = [
        {
            key: "academic_year",
            title: "Tahun Ajaran",
            value: (row) => row.original?.academic_year ?? "-",
            cellClass: "sticky",
            className: "w-48",
            sorting: true
        },
        {
            key: "periode_name",
            title: "Nama Gelombang",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_name_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{period?.name}</span>
                    ))}
                </div>
            )
        },
        {
            key: "periode_price",
            title: "Biaya Pendaftaran",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_price_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{formatCurrency(period?.price)}</span>
                    ))}
                </div>
            )
        },
        {
            key: "periode_start_periode",
            title: "Awal Periode",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_start_periode_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{formatDate(period?.start_period)}</span>
                    ))}
                </div>
            )
        },
        {
            key: "periode_end_periode",
            title: "Akhir Periode",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_end_periode_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{formatDate(period?.end_period)}</span>
                    ))}
                </div>
            )
        },
        {
            key: "admission_test_date",
            title: "Waktu Ujian",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_end_periode_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{formatDate(period?.admission_test?.date)}</span>
                    ))}
                </div>
            )
        },
        {
            key: "admission_test_mode",
            title: "Mode Ujian",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_end_periode_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{period?.admission_test?.mode}</span>
                    ))}
                </div>
            )
        },
        {
            key: "admission_test_time",
            title: "Waktu Ujian",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_end_periode_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{period?.admission_test?.time}</span>
                    ))}
                </div>
            )
        },
        {
            key: "admission_test_location",
            title: "Lokasi Ujian",
            tdClass: "p-0 py-2",
            cellClass: "flex-col",
            value: (row) => (
                <div>
                    {row.original?.periods?.map((period, keyR) => (
                        <span key={`periode_end_periode_${keyR}`} className="border-b last:border-0 border-default-300 block p-4">{period?.admission_test?.location}</span>
                    ))}
                </div>
            )
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ? enums.ppdb.status[row.original?.status] : "-",
            cellClass: "justify-center",
            type: 'badge',
            badgeColor: (row) => badges.ppdbStatus[row.original?.status],
            badgeVariant: 'outline'

        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, className, tdClass, cellClass, type, badgeColor, badgeVariant, isWrap = false }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className={cn("text-center uppercase", className)} />
        ),
        cell: ({ row }) => {
            let val = value(row);
            val = typeof val === 'string' ? val.replace("_", " ") : val

            return (
                <div className={`flex gap-2 ${cellClass ?? ""}`}>
                    {type === "badge" ? (
                        <Badge
                            variant={badgeVariant ?? ""}
                            color={
                                badgeColor(row) || "secondary"
                            }
                            className="py-1.5 min-w-[100px] justify-center"
                        >
                            {val.replace("_", " ")}
                        </Badge>
                    ) : (
                        <span
                            className={`max-w-[500px] ${isWrap ? 'text-wrap' : 'truncate'} font-medium`}
                        >
                            {val}
                        </span>
                    )}
                </div>
            )
        },
        filterFn: (row, id, filterValue) => {
            return filterValue.includes(value(row));
        },
        meta: {
            tdClass: tdClass ?? "",
        },
        enableSorting: sorting ?? false,
    }));

    const statusColumn = {
        id: "set_status",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Set Active" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex justify-center">
                    <Switch
                        className="h-8 w-14"
                        thumbClass={cn("h-7 w-7 ltr:data-[state=unchecked]:ml-0.5 ltr:data-[state=checked]:ml-6 ", {
                            "text-background": (row.original?.status === 'ACTIVE'),
                            "bg-destructive text-white": (row.original?.status !== 'ACTIVE'),
                        })}
                        disabled={row.original?.status === 'ACTIVE'}
                        onCheckedChange={() => handleOpen.confirmDialog('update', row.original?.id)}
                        thumbIcon={
                            row.original?.status === 'ACTIVE' ? (
                                <Icon icon="lucide:check" className="text-foreground stroke-primary w-5 h-5 " />
                            ) : (
                                <Icon icon="lucide:x" className=" stroke-destructive w-5 h-5" color="destructive" />
                            )
                        }
                        defaultChecked={row.original?.status === 'ACTIVE'}
                    />
                </div>
            )
        },
        enableSorting: false,
        enableHiding: false,
    };

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="ACTION" className="text-center" />
        ),
        cell: ({ row }) => {

            return (
                <div className="flex gap-1">
                    <ToolTipButton
                        text="Edit PPDB"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="success"
                        icon="mingcute:edit-2-line"
                    />
                    {/* <FetchDataContainer studentId={row.original?.id} variant="sheet" />
                    <ViewPaymentDetail title={`Validasi Pembayaran : ${row?.original?.registrations?.registration_number}`} description="Proses validasi pembayaran yang telah di lakukan" data={row?.original} isDisable={row?.original?.invoice?.status !== "WAITING_VALIDATION"} />
                    <RegistrationStatus /> */}
                </div>
            )
        },
        enableSorting: false,
        enableHiding: false,
    };

    return [
        ...fieldColumns,
        statusColumn,
        actionColumn,
    ];
};