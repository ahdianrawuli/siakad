import { usePathname, useRouter } from "next/navigation";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import ToolTipButton from "@/components/customize/tooltip-button";
import noProfilePict from "@/public/images/other/no-profile-picture.png"

export const createColumns = ({ classId, openImage }) => {
    const pathname = usePathname();
    const router = useRouter();
    const handleClickRooms = (rowId) => {
        router.push(`/cms/rapor-siswa/kelas/${classId}/siswa/${rowId}`);
    };
    const fields = [
        {
            key: "name",
            title: "Name",
            value: (row) => row.original?.name ?? "-",
            cellClass: "sticky",
            className: "w-48",
            sorting: true,
            customCell: ({ row }) => (
                <div className="flex flex-row items-center w-[220px]">
                    <div className="h-[50px] w-[50px] rounded-full overflow-hidden border border-blue-500 me-2">
                        <img
                            src={row.original?.photo || noProfilePict.src}
                            alt="Profile Picture"
                            width={50}
                            height={50}
                            style={{ objectFit: "cover" }}
                            className="object-cover cursor-pointer rounded-full overflow-hidden w-[50px] h-[50px]"
                            onClick={() => openImage(row.original?.photo || noProfilePict.src)}
                        />
                    </div>
                    <span className="font-semibold">{row.original?.name ?? "-"}</span>
                </div>
            ),
        },
        {
            key: "nisn",
            title: "NISN",
            value: (row) => row.original?.nisn ?? "-",
            cellClass: "justify-center",
        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, cellClass, type, badgeColor, badgeVariant, customCell, }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            if (customCell) return customCell({ row });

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
                        text={`Lihat Rapor Siswa ${row.original?.name}`}
                        onClick={() => handleClickRooms(row.original?.id)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <ToolTipButton
                        text={`Download PDF Rapor Siswa ${row.original?.name}`}
                        variant="outline"
                        color="success"
                        icon="material-symbols:download-rounded"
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