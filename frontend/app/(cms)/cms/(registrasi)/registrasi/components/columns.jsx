import { Icon } from "@iconify/react";

import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import ToolTipButton from "@/components/customize/tooltip-button"
import { usePathname, useRouter } from "next/navigation";

import { formatDate, ucwords } from "@/lib/utils"
import { cn } from "@/lib/utils";
import badges from "@/lib/constant/badges";
import enums from "@/lib/constant/enum";
import noProfilePict from "@/public/images/other/no-profile-picture.png"

import FetchDataContainer from "./fetch-data"
import ViewPaymentDetail from "./modal/payment-detail";
import RegistrationApproval from "./modal/registration-approval"
import DocumentListsValidation from "./modal/document-validasi.jsx"
import { useLoadingStore } from "@/store";

export const createColumns = ({
    handleOpen
}) => {
    const pathname = usePathname();
    const router = useRouter();
    const { setLoading } = useLoadingStore();

    const handleClickEdit = (rowId) => {
        setLoading(true);
        router.push(`/cms/registrasi/${rowId}/edit`);
    };

    const fields = [
        {
            key: "name",
            title: "Name",
            // value: (row) => row.original?.name ?? "-",
            cellClass: "sticky",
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
            key: "registrations.registration_number",
            title: "No Registrasi",
            value: (row) => row.original?.registrations?.registration_number ?? "-",
            sorting: true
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
                <div className="flex flex-col text-center w-[150px]">
                    <span>Tempat</span>
                    <span>Tanggal Lahir</span>
                </div>
            ),
            titleColumn: "Tempat & Tanggal Lahir",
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
            key: "province",
            title: "Provinsi",
            value: (row) => row.original?.province?.name ?? "-",
        },
        {
            key: "city",
            title: "Kota/Kabupaten",
            value: (row) => row.original?.city?.name ?? "-",
        },
        {
            key: "school_origin",
            title: "Asal Sekolah",
            value: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold">NPSN : {row.original?.school_origin_npsn ?? "-"}</span>
                    <span className="text-sm text-gray-500">{row.original?.school_origin ?? "-"}</span>
                </div>
            ),
        },
        {
            key: "entry_year",
            title: "Tahun Masuk",
            value: (row) => row.original?.entry_year ?? "-",
            cellClass: "justify-center",
        },
        {
            key: "registration_path",
            title: "Jalur Pendaftaran",
            value: (row) => row.original?.registrations?.path?.name ?? "-",
        },
        {
            key: "test_location",
            title: "Lokasi Ujian",
            value: (row) => (
                <div className="w-40">
                    {row.original?.registrations?.test_location ?? "-"}
                </div>
            ),
            isWrap: true
        },
        {
            key: "phone_number",
            title: (
                <div className="flex flex-col text-center w-[150px]">Nomor Handphone</div>
            ),
            titleColumn: "Nomor Handphone",
            value: (row) => {
                const phone = row.original?.phone_number;

                if (!phone) return "-";

                const waUrl = `https://wa.me/${phone.replace('0', '62')}`;

                return (
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex">
                        <Icon icon="mdi:whatsapp" className="text-foreground text-primary w-5 h-5 me-2" /> {phone}
                    </a>
                );
            },
        },
        {
            key: "source",
            title: "Sumber Info",
            value: (row) => row.original?.registrations?.source ?? "-",
            isWrap: true
        },
        {
            key: "va_number",
            title: "VA Number",
            value: (row) => row.original?.invoice?.virtual_account?.[0]?.va_number ?? "-",
            isWrap: true
        },
        {
            key: "registrations.admission_exam_card",
            title: "Kartu Ujian",
            // value: (row) => row.original?.registrations?.admission_exam_card ?? "-",
            value: (row) => {
                const examCard = row.original?.registrations?.admission_exam_card;

                if (!examCard) return "-";

                return (
                    <a href={examCard} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex">
                        <Icon icon="material-symbols:id-card-outline-rounded" className="text-foreground text-warning w-10 h-10" />
                    </a>
                );
            },
            cellClass: "justify-center",
            isWrap: true
        },
        {
            key: "invoice_status",
            title: "Status Pembayaran",
            value: (row) => enums.status.payment[row.original?.invoice?.status] ?? "-",
            cellClass: "justify-center w-40",
            type: 'badge',
            badgeColor: (row) => badges.status.invoice[row.original?.invoice?.status],
            badgeVariant: 'soft',
            badgeClassName: 'text-sm'
        },
        // {
        //     key: "status",
        //     title: "Status",
        //     value: (row) => row.original?.status ?? "-",
        //     cellClass: "justify-center",
        //     type: 'badge',
        //     badgeColor: (row) => badges.status.student[row.original?.status],
        // },
        {
            key: "is_document_validated",
            title: "Validasi Dokumen",
            value: (row) => enums.PARStatuses[row.original?.registrations?.is_document_validated] ?? "-",
            cellClass: "justify-center w-32",
            type: 'badge',
            badgeColor: (row) => badges.PARStatuses[row.original?.registrations?.is_document_validated],
            badgeVariant: 'outline',
        },
    ];

    const fieldColumns = fields.map(({ key, title, titleColumn, value, sorting, className, cellClass, type, badgeColor, badgeVariant, customCell, isWrap = false, badgeClassName }) => ({
        accessorKey: key,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title={title} className={cn("text-center uppercase", className)} />
        ),
        meta: { title, titleColumn },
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
                                badgeColor(row) || "secondary"
                            }
                            className={cn("py-1.5 min-w-[100px] justify-center text-center ", badgeClassName)}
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
        enableSorting: sorting ?? false,
    }));

    const statusColumn = {
        id: "set_added_wa_group",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="WA Group" className="text-center uppercase" />
        ),
        meta: { title: "WA Group" },
        cell: ({ row }) => {
            return (
                <div className="flex justify-center">
                    <Switch
                        className="h-8 w-14"
                        thumbClass={cn("h-7 w-7 ltr:data-[state=unchecked]:ml-0.5 ltr:data-[state=checked]:ml-6 ", {
                            "text-background": (row.original?.registrations?.added_wa_group),
                            "bg-destructive text-white": (!row.original?.registrations?.added_wa_group),
                        })}
                        onCheckedChange={() => handleOpen.confirmDialog('update', row.original?.id, (row.original?.registrations?.added_wa_group))}
                        thumbIcon={
                            row.original?.registrations?.added_wa_group ? (
                                <Icon icon="lucide:check" className="text-foreground stroke-primary w-5 h-5 " />
                            ) : (
                                <Icon icon="lucide:x" className=" stroke-background w-5 h-5" />
                            )
                        }
                        defaultChecked={row.original?.registrations?.added_wa_group}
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
        meta: { title: "Action" },
        cell: ({ row }) => {
            return (
                <div className="flex gap-1">
                    <FetchDataContainer studentId={row.original?.id} variant="sheet" />
                    <ViewPaymentDetail title={`Validasi Pembayaran : ${row?.original?.registrations?.registration_number}`} description="Proses validasi pembayaran yang telah di lakukan" data={row?.original} isDisable={row?.original?.invoice?.status !== "WAITING_VALIDATION"} />
                    <ToolTipButton
                        text="Validasi Dokumen"
                        onClick={() => handleOpen.documentValidation(row.original)}
                        variant="outline"
                        color="dark"
                        icon="solar:document-broken"
                    />
                    <RegistrationApproval student={row?.original} isDisable={row.original?.status === 'ACTIVE'} />
                    <ToolTipButton
                        text="Edit Data Santri"
                        onClick={() => handleClickEdit(row.original?.id)}
                        variant="outline"
                        color="warning"
                        icon="mingcute:edit-2-line"
                    />
                    <ToolTipButton
                        text="Generate Kartu Ujian"
                        onClick={() => handleOpen.generateExamCard(row.original?.id)}
                        variant="outline"
                        color="primary"
                        isDisable={row.original?.registrations?.admission_exam_card}
                        icon="solar:card-2-outline"
                    />
                    <ToolTipButton
                        text="Lihat Password User"
                        onClick={() => handleOpen.credentialModal(row.original)}
                        variant="outline"
                        color="warning"
                        icon="fluent:password-20-regular"
                    />
                    <ToolTipButton
                        text="Hapus Data Santri"
                        onClick={() => handleOpen.confirmDialog('delete', row.original?.id)}
                        variant="outline"
                        color="destructive"
                        icon="cuida:trash-outline"
                    />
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