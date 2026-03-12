"use client";

import { Fragment, useEffect, useState, useRef } from "react";
import {
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";

import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTableToolbar } from "@/components/table/data-table-toolbar";
import { DataTable } from "@/components/table/data-table";
import { DataTablePagination } from "@/components/table/data-table-pagination";
import { Input } from '@/components/ui/input';

import ConfirmationDialog from "@/components/confirmation-dialog";
import ViewCredential from "./components/modal/view-credential";
import DocumentListsValidation from "./components/modal/document-validasi.jsx"

import { createColumns } from "./components/columns";
import { showToast } from "@/components/customize/toast";

import { getTableFilterOptions } from "@/lib/utils";
import enums from "@/lib/constant/enum";

import { userAuthStore } from "@/store/auth.store";
import { useLoadingStore } from "@/store";

import Masters from "@api/masters";
import Schools from "@api/schools";
import Students from "@api/students";
import Users from "@api/users";

const TABLE_ID = "student_registration";
export default function StudentRegistrationListTable({ onEdit }) {
    const { user } = userAuthStore();
    const inputRefs = useRef({});

    // Data & Pagination state
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [sorting, setSorting] = useState([]);
    const [search, setSearch] = useState("");
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState(() => {
        if (typeof window === "undefined") return {};
        return JSON.parse(sessionStorage.getItem(`TVColumn_${user?.username}_${TABLE_ID}`) || "{}");
    });
    const [columnFilters, setColumnFilters] = useState([]);
    const [serverFilters, setServerFilters] = useState({});

    // Filter options state
    // const [filterSchoolOrigins, setFilterSchoolOrigins] = useState([]);
    const [filterProvinces, setFilterProvinces] = useState([]);
    const [filterCities, setFilterCities] = useState([]);
    const [filterRegistrationPath, setFilterRegistrationPath] = useState([]);
    const [filterTestLocation, setFilterTestLocation] = useState([]);

    // Confirmation dialog state
    const [todoAction, setTodoAction] = useState("");
    const [studentId, setStudentId] = useState("");
    const [statusUpdated, setStatusUpdated] = useState("");
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [titleText, setTitleText] = useState("");
    const [confirmDescription, setConfirmDescription] = useState("");
    const [buttonText, setButtonText] = useState("");
    const [buttonText2, setButtonText2] = useState("");
    const [toastMessage, setToastMessage] = useState("");

    const [studentSelected, setStudentSelected] = useState({})
    const [openDocumentValidationModal, setOpenDocumentValidation] = useState(false)

    // PPDB
    const academicYearFetchRef = useRef(false);
    const [academicYear, setAcademicYear] = useState([])
    const [ppdbPeriods, setPpdbPeriods] = useState([])
    const [ppdbPeriodId, setPpdbPeriodId] = useState("")

    // View Credential Modal State
    const [openCredentialModal, setOpenCredentialModal] = useState(false);
    const [userCredential, setUserCredential] = useState({
        username: "",
        password: "",
        entity_id: "",
        entity: "",
        school_id: "",
        studentId: "",
        studentName: "",
        studentNisn: "",
        studentPhoto: "",
    });
    const [, setShowPassword] = useState(false);

    const { setLoading } = useLoadingStore();

    // const columnSesstionStorage = sessionStorage.getItem(`TVColumn_${user?.username}_${TABLE_ID}`)
    // console.log('Column Session Storage : ', columnSesstionStorage)

    const getGroupStudent = async () => {
        try {
            const respGroup = await Students.groupby({
                by: "school_origin,province",
            });

            if (respGroup.success) {
                const groups = respGroup.data || [];
                // const groupsSchoolOrigin =
                //     groups
                //         .find((item) => item.field === "school_origin")
                //         ?.data?.map((group) => ({
                //             label: group.name || group.school_origin,
                //             value: group.school_origin,
                //         })) || [];

                const groupsProvinces =
                    groups
                        .find((item) => item.field === "province")
                        ?.data?.map((group) => ({
                            label: group.name || group.name,
                            value: group.province,
                        })) || [];

                // setFilterSchoolOrigins(groupsSchoolOrigin);
                setFilterProvinces(groupsProvinces);
            }
        } catch (error) {
            console.error("Error Get Group Job : ", error);
        }
    };

    const getGroupStudentRegistration = async () => {
        try {
            const respGroup = await Students.registration.groupby({
                by: "registration_path,test_location",
            });

            if (respGroup.success) {
                const groups = respGroup.data || [];

                const groupsRegistrationPath =
                    groups
                        .find((item) => item.field === "registration_path")
                        ?.data?.map((group) => ({
                            label: group.name,
                            value: group.value,
                        })) || [];

                const groupsTestLocation =
                    groups
                        .find((item) => item.field === "test_location")
                        ?.data?.map((group) => ({
                            label: group.name,
                            value: group.name,
                        })) || [];

                setFilterRegistrationPath(groupsRegistrationPath);
                setFilterTestLocation(groupsTestLocation);
            }
        } catch (error) {
            console.error("Error Get Group Job : ", error);
        }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const sort = sorting
                .map((item) => {
                    const fixedId = item.id.replace("_", ".");
                    return `${fixedId}:${item.desc ? "desc" : "asc"}`;
                })
                .join(",");

            const result = await Students.registration.lists({
                page: page + 1,
                limit: pageSize,
                status: 'REGISTERED',
                source_data: "REGISTRATION",
                search: search,
                ...serverFilters,
                sort,
                ppdb_period_id: ppdbPeriodId
            });

            setData(result?.data?.item ?? []);
            setTotal(result?.data?.meta?.total_items ?? 0);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    const confirmDialog = (todo, student_id, statusUpdated) => {
        setTodoAction(todo);
        if (todo === "update") {
            setTitleText("Konfirmasi Mengubah Status");
            setConfirmDescription(
                `Apakah kamu yakin merubah status sudah dimasukkan ke group wa untuk santri ini?`
            );
            setButtonText("Ubah");
            setButtonText2("Mengubah");
            setToastMessage(`Sukses memperbarui status sudah dimasukkan ke group wa santri`);
        } else if (todo === "delete") {
            setTitleText("Konfirmasi Hapus Data Registrasi Santri");
            setConfirmDescription(
                `Apakah kamu yakin menghapus data registrasi santri ini? Data yang dihapus tidak dapat dikembalikan lagi.`
            );
            setButtonText("Hapus");
            setButtonText2("Menghapus");
            setToastMessage(`Sukses menghapus data registrasi santri`);
        } else if (todo === "generate-user-account") {
            setTitleText("Konfirmasi Generate Ulang Akun User Santri");
            setConfirmDescription(
                `Apakah kamu yakin untuk generate ulang akun user santri ini?`
            );
            setButtonText("Generate Ulang");
            setButtonText2("Mengenerate ulang");
            setToastMessage(`Sukses mengenerate ulang akun user santri`);
        }

        setStudentId(student_id);
        setStatusUpdated(!statusUpdated);
        setOpenConfirmDialog(true);
    };

    const onCloseConfirmDialog = () => {
        setStudentId("");
        setOpenConfirmDialog(false);
    };

    const onConfirmDialog = async () => {
        setLoading(true);
        try {
            let response = {};

            if (todoAction === "update") {
                response = await Students.registration.update.data(studentId, {
                    added_wa_group: statusUpdated,
                });
            } else if (todoAction === "delete") {
                response = await Students.registration.delete(studentId);
            } else if (todoAction === "generate-user-account") {
                // response = await Students.registration.generate.user_account(studentId);
                showToast("success", "Berhasil generate ulang akun user santri", 1500);
            }

            if (response.success) {
                await fetchData();
                setLoading(false);
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error("Failed to delete staff", error);
        }
    };

    const documentValidation = async (student) => {
        setStudentSelected(student)
        setOpenDocumentValidation(true)
    }

    const handleFilterChange = async (column, value) => {
        if (column === "province") {
            const resGroupCity = await Students.groupby({
                by: "city",
                province: value,
            });

            if (resGroupCity.success) {
                const groups = resGroupCity.data || [];

                const groupsSchoolCities =
                    groups
                        .find((item) => item.field === "city")
                        ?.data?.map((group) => ({
                            label: group.name || group.name,
                            value: group.city,
                        })) || [];

                setFilterCities(groupsSchoolCities);
            }
        }

        setServerFilters((prev) => {
            const newFilters = { ...prev, [column]: value };
            if (value === "" || value === null) {
                delete newFilters[column];
            }
            return newFilters;
        });
        setPage(0);
    };

    const generateExamCard = async (studentId) => {
        setLoading(true);
        try {
            const res = await Students.registration.generate.exam_card(studentId);
            if (res?.success) {
                if (!res?.data) {
                    fetchData();
                    showToast("error", "Kartu Ujian tidak tersedia", 1500);
                    setTimeout(() => {
                        setLoading(false)
                    }, 1500)
                    return;
                }

                showToast("success", "Sukses mengenerate kartu ujian santri", 1500);
                const newTab = window.open('', '_blank');
                newTab?.location.replace(res?.data);

                await fetchData();
                setLoading(false)
            } else {
                showToast("error", "Error Generate Kartu Ujian", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }
        } catch (error) {
            console.error("Error Generate Kartu Ujian :", error);
            setLoading(false);
        }
    }

    const regenerateExamCard = async () => {
        setLoading(true);
        try {
            const res = await Students.registration.generate.re_exam_card({
                school_id: user?.school_id
            });

            if (res?.success) {
                showToast("success", "Sukses mengenerate ulang kartu ujian santri", 2000);
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            } else {
                console.error("Error Generate Kartu Ujian :", error);
                showToast("error", "Error Generate Kartu Ujian", 2000);
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
            }
        } catch (error) {
            console.error("Error Generate Kartu Ujian :", error);
            showToast("error", "Error Generate Kartu Ujian", 2000);
            setTimeout(() => {
                setLoading(false)
            }, 2000)
        }
    }

    const exportRegistrationsExcel = async () => {
        setLoading(true);
        try {
            const res = await Students.exports.registration.data();

            if (!res) throw new Error("Gagal export data");

            const blob = new Blob([res.data], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download = `data-registrasi-${new Date().toISOString().split("T")[0]}.xlsx`;
            link.click();
            setLoading(false);
        } catch (error) {
            console.error("Error exporting registrations to Excel:", error);
            setLoading(false);
        }
    };

    const handleFileExamImport = async (e) => {
        setLoading(true)
        const file = e.target.files[0];
        if (!file) {
            alert("Pilih file Excel dulu");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await Students.fImport.exam(formData)

            if (!response) throw new Error("Gagal Import data");

            const blob = new Blob([response.data], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download = `Hasil Kelulusan Santri - ${new Date().toISOString().split("T")[0]}.xlsx`;
            link.click();
            setLoading(false);
        } catch (error) {
            console.error("❌ Error upload:", error);
            showToast("error", "Terjadi kesalahan saat upload.", 1500);
            setTimeout(() => {
                setLoading(false)
            }, 1500);
        }
    }

    const credentialModal = async (student) => {
        setLoading(true);

        try {
            const father = student?.guardians.find(item => item.relationship === "FATHER");
            const response = await Users.credentials.get({
                entity_id: father?.id,
                entity: 'ORANG_TUA',
                school_id: student?.school_id
            });

            if (response.success) {
                setUserCredential({
                    username: response.data.username,
                    password: response.data.passotp,
                    entity_id: father?.id,
                    entity: 'ORANG_TUA',
                    school_id: student?.school_id,
                    studentId: student?.id,
                    studentName: student?.name,
                    studentNisn: student?.nisn,
                    studentPhoto: student?.photo,
                });

                setOpenCredentialModal(true);
            } else {
                setUserCredential({
                    username: "",
                    password: "",
                    entity_id: "",
                    entity: 'ORANG_TUA',
                    school_id: student?.school_id,
                    studentId: student?.id,
                    studentName: student?.name,
                    studentNisn: student?.nisn,
                    studentPhoto: student?.photo,
                });

                setOpenCredentialModal(true);
            }
        } catch (error) {
            console.error("error:", error);
            showToast("error", "Terjadi kesalahan");
        } finally {
            setLoading(false);
        }
    };

    const closeCredentialModal = () => {
        setOpenCredentialModal(false);
        setShowPassword(false);
        setUserCredential({
            username: "",
            password: "",
            entity_id: "",
            entity: "",
            school_id: "",
            studentId: "",
            studentName: "",
            studentNisn: "",
            studentPhoto: "",
        });
    };

    // useEffect hooks
    useEffect(() => {
        fetchData();
    }, [page, pageSize, search, sorting, serverFilters, ppdbPeriodId]);

    useEffect(() => {
        getGroupStudent();
        getGroupStudentRegistration();
    }, []);

    const handleOpen = {
        confirmDialog,
        documentValidation,
        generateExamCard,
        credentialModal
    }

    const columns = createColumns({ handleOpen });
    const table = useReactTable({
        data,
        columns,
        pageCount: Math.ceil(total / pageSize),
        manualPagination: true,
        manualSorting: true,
        manualFiltering: true,
        enableMultiSort: true,
        state: {
            sorting,
            columnVisibility,
            rowSelection,
            columnFilters,
            pagination: {
                pageIndex: page,
                pageSize: pageSize,
                from: page * pageSize + 1,
                to: Math.min((page + 1) * pageSize, total),
                total: total,
            },
        },
        onPaginationChange: (updater) => {
            if (typeof updater === "function") {
                const newState = updater({ pageIndex: page, pageSize: pageSize });
                setPage(newState.pageIndex);
                setPageSize(newState.pageSize);
            } else {
                setPage(updater.pageIndex);
                setPageSize(updater.pageSize);
            }
        },
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnVisibilityChange: (updater) => {
            setColumnVisibility(prev => {
                const next =
                    typeof updater === "function" ? updater(prev) : updater;

                sessionStorage.setItem(
                    `TVColumn_${user?.username}_${TABLE_ID}`,
                    JSON.stringify(next)
                );

                return next;
            });
        },
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
    });

    const filters = [
        {
            column: "gender",
            title: "Jenis Kelamin",
            options: getTableFilterOptions(enums.gender),
        },
        {
            column: "invoice_status",
            title: "Status Pembayaran",
            options: getTableFilterOptions(enums.status.payment),
        },
        // {
        //     column: "school_origin",
        //     title: "Asal Sekolah",
        //     options: filterSchoolOrigins,
        // },
        {
            column: "province",
            title: "Provinsi",
            options: filterProvinces,
        },
        {
            column: "city",
            title: "Kota/Kabupaten",
            options: filterCities,
        },
        {
            column: "registration_path",
            title: "Jalur Pendaftaran",
            options: filterRegistrationPath,
        },
        {
            column: "test_location",
            title: "Lokasi Ujian",
            options: filterTestLocation,
        }
    ];

    const fetchAcademicYear = async () => {
        try {
            const academicYearResponse = await Masters.config.academic_year();

            if (academicYearResponse.success) {
                setAcademicYear(academicYearResponse?.data)
            } else {
                console.error('Error Fetch Academic Year : ', academicYearResponse.message)
            }
        } catch (error) {
            console.error("Error Fetch Academic Year : ", error);
        }
    }

    useEffect(() => {
        if (academicYearFetchRef.current) return;
        academicYearFetchRef.current = true;

        fetchAcademicYear();
    }, []);

    const handleAcademicYearChange = async (value) => {
        setLoading(true)
        try {
            const ppdbResponse = await Schools.ppdb.lists({
                academic_year: value
            })

            if (ppdbResponse.success) {
                const ppdbInfo = ppdbResponse?.data?.item?.[0];

                if (ppdbInfo?.periods?.length > 0) {
                    setPpdbPeriods(ppdbInfo?.periods)
                    setLoading(false)
                } else {
                    setPpdbPeriods([])
                    showToast('error', 'Tidak ada periode PPDB dalam tahun ajaran tersebut', 1500);
                    setTimeout(() => {
                        setLoading(false)
                    }, 1500)
                }
            } else {
                console.error("Error Handle Academic Year Change : ", ppdbResponse.message)
            }
        } catch (error) {
            console.error("Error Handle Academic Year Change : ", error)
        }
    }

    const handlePeriodChange = async (value) => {
        try {
            setPpdbPeriodId(value);
        } catch (error) {
            console.error("Error handle ppdb period change : ", error)
        }
    }

    return (
        <Fragment>
            <CardHeader className="flex-row items-center space-x-0 space-y-0 mb-4">
                <CardTitle className="flex-1">Data Registrasi Santri</CardTitle>
                <div className="">
                    <Button
                        onClick={fetchData}
                        className="flex-none border-warning text-default-600 h-9 text-xs font-medium"
                        variant="soft"
                        color="warning"
                    >
                        <Icon icon="streamline:database-refresh-remix" className="w-4 h-4 mr-2" />
                        Refresh Data
                    </Button>
                    <Button
                        onClick={regenerateExamCard}
                        className="flex-none border-primary/50 text-default-600 h-9 text-xs font-medium ml-2"
                        variant="outline"
                        color="primary"
                    >
                        <Icon icon="solar:card-2-bold" className="w-4 h-4 mr-2" />
                        Generate Kartu Ujian
                    </Button>
                    <Button
                        onClick={exportRegistrationsExcel}
                        className="flex-none border-warning/50 text-default-600 h-9 text-xs font-medium ml-2"
                        variant="outline"
                        color="warning"
                    >
                        <Icon icon="file-icons:microsoft-excel" className="w-3.5 h-3.5 mr-2" />
                        Export Data
                    </Button>
                    <Button
                        onClick={() => inputRefs.current?.click()}
                        className="flex-none border-success/50 text-default-600 h-9 text-xs font-medium ml-2"
                        variant="outline"
                        color="success"
                    >
                        <Icon icon="tabler:database-import" className="w-3.5 h-3.5 mr-2" />
                        Import Kelulusan
                    </Button>
                    <Input
                        ref={(el) => (inputRefs.current = el)}
                        type="file"
                        accept=".xlsx"
                        className="hidden"
                        onChange={(e) => handleFileExamImport(e)}
                    />
                </div>
            </CardHeader>
            <div className="flex items-center px-4 space-x-0 space-y-0 mb-4">
                <div className="ml-auto">
                    <span className="font-medium">Tahun Ajaran : </span>
                    {academicYear && (
                        academicYear.map(academic => {
                            academic
                        })
                    )}
                    <select
                        className="flex-none border border-primary rounded-md px-3 h-9 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => handleAcademicYearChange(e.target.value)}
                    >
                        <option value="">-- Pilih Tahun Ajaran --</option>
                        {academicYear && (
                            academicYear.map((academic, index) => (
                                <option key={`academic-year-${index}`} value={academic.value}>{academic.value}</option>
                            ))
                        )}
                    </select>
                    <span className="font-medium ml-4">Gelombang PPDB : </span>
                    <select
                        className="flex-none border border-primary rounded-md px-3 h-9 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => setPpdbPeriodId(e.target.value)}
                    >
                        <option value="">-- Pilih Gelombang PPDB --</option>
                        {ppdbPeriods && (
                            ppdbPeriods.map((period, index) => (
                                <option key={`ppdb-period-${index}`} value={period.id}>{period.name}</option>
                            ))
                        )}
                    </select>
                </div>
            </div>
            <CardContent>
                <div className="space-y-4">
                    <DataTableToolbar
                        table={table}
                        onSearch={setSearch}
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        serverFilters={serverFilters}
                    />
                    <DataTable table={table} stickyFirst={true} />
                    <DataTablePagination table={table} />
                </div>
            </CardContent>
            <ConfirmationDialog
                open={openConfirmDialog}
                onConfirm={onConfirmDialog}
                onClose={onCloseConfirmDialog}
                titleText={titleText}
                description={confirmDescription}
                toastMessage={toastMessage}
                buttonText={buttonText}
                buttonText2={buttonText2}
            />
            <ViewCredential
                open={openCredentialModal}
                onClose={closeCredentialModal}
                userCredential={userCredential}
                setLoading={setLoading}
            />
            <DocumentListsValidation
                open={openDocumentValidationModal}
                setOpenDocumentValidation={setOpenDocumentValidation}
                fetchData={fetchData}
                student={studentSelected}
                registration={studentSelected?.registrations}
                userData={user}
                setLoading={setLoading}
            />
        </Fragment>
    );
}
