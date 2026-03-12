
import { usePathname, useRouter } from "next/navigation";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import ToolTipButton from "@/components/customize/tooltip-button";

export const createColumns = ({ onEdit, handleOpenConfirmDialog }) => {
    const pathname = usePathname();
    const router = useRouter();
    const handleClickRooms = (rowId) => {
        router.push(`/cms/rapor-siswa/kelas/${rowId}`);
    };
    const fields = [
        {
            key: "class_name",
            title: "Nama Kelas",
            value: (row) => row.original?.class_name ?? "-",
            sorting: true,
        },
        {
            key: "class_grade",
            title: "Jenjang/Kelas",
            value: (row) => row.original?.class_grade ?? "-",
            cellClass: "justify-center",
            sorting: true,
        },
        {
            key: "program_study",
            title: "Program Studi",
            value: (row) => row.original?.program_study ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "academic_year",
            title: "Tahun Ajaran",
            value: (row) => row.original?.academic_year ?? "-",
            cellClass: "justify-center",
        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, cellClass, type, badgeColor, badgeVariant }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className="text-center uppercase" />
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
                        text={`Lihat Rapor Siswa ${row.original?.class_name}`}
                        onClick={() => handleClickRooms(row.original?.id)}
                        variant="outline"
                        color="primary"
                        icon="heroicons:eye"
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