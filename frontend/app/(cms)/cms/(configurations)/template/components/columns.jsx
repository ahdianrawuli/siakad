import truncate from "html-truncate";
import { useRouter } from "next/navigation";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import ToolTipButton from "@/components/customize/tooltip-button";

import { truncateHtml } from "@/lib/utils"
// import FetchDataContainer from "./fetch-data"

export const createColumns = ({ onEdit }) => {
    const router = useRouter();
    const handleClickEdit = (rowId) => {
        router.push(`/cms/template/${rowId}/edit`);
    };

    const fields = [
        {
            key: "name",
            title: "Nama Template",
            value: (row) => row.original?.name ?? "-",
            sorting: true,
        },
        {
            key: "code",
            title: "Template Code",
            value: (row) => row.original?.code ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "template",
            title: "Template",
            value: (row) => row.original?.template ?? "-",
        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, cellClass, type, badgeColor, badgeVariant }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className="text-center uppercase" />
        ),
        cell: ({ row }) => {
            let val = value(row);

            if (key === "template") {
                const truncatedHtml = truncate(val, 200, { ellipsis: "..." });

                return (
                    <div className={`flex gap-2 ${cellClass ?? ""}`}>
                        <span
                            className="max-w-[500px] font-medium prose prose-sm"
                            dangerouslySetInnerHTML={{ __html: truncatedHtml }}
                        />
                    </div>
                );
            }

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
                        text="Edit Template"
                        onClick={() => handleClickEdit(row.original.id)}
                        variant="outline"
                        color="success"
                        icon="mingcute:edit-2-line"
                    />
                    {/* <FetchDataContainer detail={row.original} variant="sheet" /> */}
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