import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";

import noProfilePict from "@/public/images/other/no-profile-picture.png"

import FetchDataContainer from "./fetch-data"
import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, openImage, handleOpenConfirmDialog }) => {
    const fields = [
        {
            key: "teacher.id",
            title: "Nama Guru",
            value: (row) => row.original?.teacher?.name ?? "-",
            customCell: ({ row }) => (
                <div className="flex flex-row items-center w-[250px]">
                    <div className="h-[50px] w-[50px] rounded-full overflow-hidden border border-blue-500 me-2">
                        <img
                            src={row.original?.teacher?.picture || noProfilePict.src}
                            alt="Profile Picture"
                            width={50}
                            height={50}
                            style={{ objectFit: "cover" }}
                            className="object-cover cursor-pointer rounded-full overflow-hidden w-[50px] h-[50px]"
                            onClick={() => openImage(row.original?.teacher?.picture || noProfilePict.src)}
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold">{row.original?.teacher?.name ?? "-"}</span>
                    </div>
                </div>
            ),
            sorting: true,
        },
        {
            key: "teacher.nip",
            title: "NIP",
            value: (row) => row.original?.teacher?.nip ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "class_name",
            title: "Nama Kelas",
            value: (row) => row.original?.class?.class_name ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "class_grade",
            title: "Jenjang/Kelas",
            value: (row) => row.original?.class?.class_grade ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "program_study",
            title: "Program Studi",
            value: (row) => row.original?.class?.program_study ?? "-",
            cellClass: "justify-center",
        }
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, cellClass, type, badgeColor, badgeVariant, customCell }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            if (customCell) { return customCell({ row }); }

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
                            className="py-1.5"
                        >
                            {val.replace("_", " ")}
                        </Badge>
                    ) : (
                        <span
                            className={`max-w-[500px] truncate font-medium`}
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

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Action" className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex gap-1 justify-center" >
                    <ToolTipButton
                        text="Edit Wali Kelas"
                        onClick={() => onEdit(row.original)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <FetchDataContainer detail={row.original} variant="sheet" />
                    <ToolTipButton
                        text="Hapus Wali Kelas"
                        onClick={() => handleOpenConfirmDialog('delete',
                            // row.original?.id
                        )}
                        variant="outline"
                        color="destructive"
                        icon="cuida:trash-outline"
                    />
                </div >
            )
        },
        enableSorting: false,
        enableHiding: false,
    };

    return [
        ...fieldColumns,
        actionColumn,
    ];
};