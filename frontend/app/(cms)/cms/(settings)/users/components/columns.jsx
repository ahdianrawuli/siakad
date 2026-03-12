import { Icon } from "@iconify/react";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import { cn } from "@/lib/utils";
import badges from "@/lib/constant/badges";

import ToolTipButton from "@/components/customize/tooltip-button";
// import FetchDataContainer from "./fetch-data"
// import ViewPaymentDetail from "./modal/payment-detail";
// import RegistrationStatus from "./modal/registration-status"

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "name",
            title: "Name",
            value: (row) => row.original?.name ?? "-",
            cellClass: "sticky",
            className: "w-48",
            sorting: true
        },
        {
            key: "username",
            title: "Username",
            value: (row) => row.original?.username ?? "-",
        },
        {
            key: "phone_number",
            title: "Phone Number",
            value: (row) => row.original?.phone_number ?? "-",
        },
        {
            key: "email",
            title: "Email",
            value: (row) => row.original?.email ?? "-",
        },
        {
            key: "entity",
            title: "Entity",
            value: (row) => row.original?.entity ?? "-",
            cellClass: "justify-center",
            type: 'badge',
            badgeColor: badges.user.entity,
        },
        {
            key: "role",
            title: "Role",
            value: (row) => row.original?.role?.name ?? "-",
            cellClass: "justify-center uppercase",
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status.replace(" ", "_") ?? "-",
            cellClass: "justify-center",
            type: 'badge',
            badgeColor: badges.stringStatus,
            badgeVariant: 'outline'
        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, className, cellClass, type, badgeColor, badgeVariant, isWrap = false }) => ({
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
                                badgeColor[value(row)] || "secondary"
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
        meta: { title },
        enableSorting: sorting ?? false,
    }));

    const statusColumn = {
        id: "set_status",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Ubah Status" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex justify-center">
                    <Switch
                        className="h-8 w-14"
                        thumbClass={cn("h-7 w-7 ltr:data-[state=unchecked]:ml-0.5 ltr:data-[state=checked]:ml-6 ", {
                            "text-background": (row.original?.status === 'ACTIVE'),
                            "bg-destructive text-white": (!row.original?.status === 'ACTIVE'),
                        })}
                        onCheckedChange={() => handleOpenConfirmDialog(row.original?.id, (row.original?.status === 'ACTIVE'))}
                        thumbIcon={
                            row.original?.status === 'ACTIVE' ? (
                                <Icon icon="lucide:check" className="text-foreground stroke-primary w-5 h-5 " />
                            ) : (
                                <Icon icon="lucide:x" className=" stroke-background w-5 h-5" />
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
                        text="Edit Users"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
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