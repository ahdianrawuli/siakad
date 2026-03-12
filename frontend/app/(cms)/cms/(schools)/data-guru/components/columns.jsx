import { DataTableColumnHeader } from "@/components/table/data-table-column-header";

import { Icon } from "@iconify/react";
import { cn, formatDate, ucwords } from "@/lib/utils"

import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum"

import noProfilePict from "@/public/images/other/no-profile-picture.png"

import ToolTipButton from "@/components/customize/tooltip-button";
// import FetchDataContainer from "./fetch-data"
// import ViewPaymentDetail from "./modal/payment-detail";
// import RegistrationStatus from "./modal/registration-status"

export const createColumns = ({ onEdit, openImage, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "name",
            title: "Name",
            value: (row) => row.original?.full_name ?? "-",
            sorting: true,
            customCell: ({ row }) => (
                <div className="flex flex-row items-center w-[250px]">
                    <div className="h-[50px] w-[50px] rounded-full overflow-hidden border border-blue-500 me-2">
                        <img
                            src={row.original?.picture || noProfilePict.src}
                            alt="Profile Picture"
                            width={50}
                            height={50}
                            style={{ objectFit: "cover" }}
                            className="object-cover cursor-pointer rounded-full overflow-hidden w-[50px] h-[50px]"
                            onClick={() => openImage(row.original?.picture || noProfilePict.src)}
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold">{row.original?.full_name ?? "-"}</span>
                        <span className="text-sm text-gray-500">{`NIK: ${row.original?.nik ?? "-"}`}</span>
                    </div>
                </div>
            ),
        },
        {
            key: "nuptk",
            title: "NUPTK",
            value: (row) => row.original?.nuptk ?? "-",
        },
        {
            key: "nip",
            title: "NIP",
            value: (row) => row.original?.nip ?? "-",
        },
        {
            key: "gender",
            title: "Gender",
            cellClass: "justify-center",
            value: (row) => row.original?.gender ? enums.gender[row.original?.gender] : "-",
        },
        {
            key: "birth",
            title: (
                <div className="flex flex-col text-center w-32">
                    <span>Tempat</span>
                    <span>Tanggal Lahir</span>
                </div>
            ),
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">{row.original?.birth_place ?? "-"}</span>
                    <span className="text-sm text-gray-500">{row.original?.birth_date ? formatDate(row.original?.birth_date) : "-"}</span>
                </div>
            ),
        },
        {
            key: "marital_status",
            title: "Status Pernikahan",
            cellClass: "justify-center",
            value: (row) => enums.maritalStatus[row.original?.marital_status],
        },
        {
            key: "religion",
            title: "Agama",
            value: (row) => row.original?.religion ?? "-",
        },
        {
            key: "education",
            title: "Pendidikan",
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">{enums.education[row.original?.education_level]}</span>
                    <span className="text-sm text-gray-500">{row.original?.education_name ?? "-"}</span>
                </div>
            ),
        },
        {
            key: "major",
            title: "Bidang Studi",
            value: (row) => row.original?.major ?? "-",
        },
        {
            key: "email",
            title: "E-Mail",
            value: (row) => row.original?.email ?? "-",
        },
        {
            key: "phone",
            title: "No. Telepon",
            value: (row) => row.original?.phone ?? "-",
        },
        {
            key: "address",
            title: "Alamat",
            value: (row) => (
                <div className="flex flex-col w-56">
                    <span>{row.original?.address ?? "-"}</span>
                </div>
            ),
            isWrap: true
        },
        {
            key: "employment_status",
            title: "Status Kepegawaian",
            value: (row) => row.original?.employment_status ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ?? "-",
            cellClass: "justify-center",
            type: 'badge',
            badgeColor: badges.stringStatus,
            badgeVariant: 'outline'

        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, className, cellClass, type, badgeColor, badgeVariant, customCell, isWrap = false }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className={cn("text-center uppercase", className)} />
        ),
        cell: ({ row }) => {
            if (customCell) {
                return customCell({ row });
            }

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
                        onCheckedChange={() => handleOpenConfirmDialog('update', row.original?.id, (row.original?.status === 'ACTIVE'))}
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
                        text="Edit Staff"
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