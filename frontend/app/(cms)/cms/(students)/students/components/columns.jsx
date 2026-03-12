import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";

import { formatDate, ucwords } from "@/lib/utils"
import { cn } from "@/lib/utils";
import badges from "@/lib/constant/badges";
import noProfilePict from "@/public/images/other/no-profile-picture.png"

import FetchDataContainer from "./fetch-data"
// import ViewPaymentDetail from "./modal/payment-detail";
// import RegistrationStatus from "./modal/registration-status"

export const createColumns = ({ openImage }) => {
    const fields = [
        {
            key: "name",
            title: "Name",
            value: (row) => row.original?.name ?? "-",
            cellClass: "sticky",
            className: "w-48",
            sorting: true,
            customCell: ({ row }) => (
                <div className="flex gap-2 w-[250px] items-center">
                    <div className="w-[50px] aspect-square rounded-full overflow-hidden border border-blue-500 shrink-0">
                        <img
                            src={row.original?.photo || noProfilePict.src}
                            alt="Profile Picture"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>

                    <FetchDataContainer
                        studentId={row.original?.id}
                        variant="sheet"
                        trigger="text"
                        triggerText={row.original?.name ?? "-"}
                    />
                </div>
            ),
        },
        {
            key: "nisn",
            title: "NISN",
            value: (row) => row.original?.nisn ?? "-",
        },
        {
            key: "gender",
            title: "Jenis Kelamin",
            value: (row) => row.original?.gender ?? "-",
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
                    <span className="font-semibold">{row.original?.place_of_birth ?? "-"}</span>
                    <span className="text-sm text-gray-500">{row.original?.date_of_birth ? formatDate(row.original?.date_of_birth) : "-"}</span>
                </div>
            ),
        },
        {
            key: "address",
            title: "Alamat",
            value: (row) => (
                <div className="flex flex-col w-80">
                    <span>{row.original?.address ?? "-"}</span>
                    <span>{`${row.original?.village?.name ? ucwords(row.original?.village?.name) : "-"}, ${row.original?.district?.name ? ucwords(row.original?.district?.name) : "-"}`}</span>
                    <span>{`${row.original?.city?.name ? ucwords(row.original?.city?.name) : "-"}, ${row.original?.province?.name ? ucwords(row.original?.province?.name) : "-"} - ${row.original?.postal_code ?? '-'}`}</span>
                </div>
            ),
            isWrap: true
        },
        {
            key: "class",
            title: "Kelas",
            value: (row) => row.original?.class?.name ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "attandance_group",
            title: "Kelompok Absen",
            value: (row) => (
                <div className="flex flex-col">
                    <span>Sakit : {row.original?.attendance_group?.sick ?? "-"}</span>
                    <span>Izin : {row.original?.attendance_group?.permission ?? "-"}</span>
                    <span>Alpha : {row.original?.attendance_group?.absent ?? "-"}</span>
                </div>
            ),
            cellClass: "justify-center"
        },
        {
            key: "dormitory",
            title: "Asrama",
            value: (row) => row.original?.dormitory?.name ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "entry_year",
            title: "Tahun Masuk",
            value: (row) => row.original?.entry_year ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "status",
            title: "Status",
            value: (row) => row.original?.status ?? "-",
            cellClass: "justify-center",
            type: 'badge',
            badgeColor: badges.status.student,
            badgeVariant: 'outline'

        },
    ];

    const fieldColumns = fields.map(({ key, title, value, sorting, className, cellClass, type, badgeColor, badgeVariant, customCell, isWrap = false }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className={cn("text-center uppercase", className)} />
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

    const actionColumn = {
        id: "actions",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="ACTION" className="text-center" />
        ),
        cell: ({ row }) => {

            return (
                <div className="flex gap-1">
                    <FetchDataContainer studentId={row.original?.id} variant="sheet" />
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
        actionColumn,
    ];
};