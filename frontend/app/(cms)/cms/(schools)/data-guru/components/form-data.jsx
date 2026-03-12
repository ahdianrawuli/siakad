import enums from "@/lib/constant/enum";
import { ucwords } from "@/lib/utils"

const CreateFormData = (initialValues = {}) => {
    const religionOptions = Object.entries(enums.religions).map(([key, religion]) => ({
        value: key,
        label: ucwords(religion)
    }))

    const maritalStatuses = Object.entries(enums.maritalStatus).map(([key, marital]) => ({
        value: key,
        label: ucwords(marital.replace("_", " "))
    }))

    const educations = Object.entries(enums.education).map(([key, edu]) => ({
        value: key,
        label: edu
    }))

    const genders = Object.entries(enums.gender).map(([key, gen]) => ({
        value: key,
        label: ucwords(gen)
    }))

    return {
        format: {
            view: 'default'
        },
        items: {
            school_id: {
                type: "input",
                value: initialValues?.school_id || "",
                options: {
                    type: "hidden",
                    name: "school_id",
                }
            },
            picture: {
                type: "profile",
                required: true,
                value: initialValues?.picture || "",
                options: {
                    type: "file",
                    name: "picture",
                    label: "Profile Picture",
                    placeholder: "Pilih Profile Picture"
                },
                col: 3
            },
            full_name: {
                type: "input",
                required: true,
                value: initialValues?.full_name || "",
                options: {
                    type: "text",
                    name: "full_name",
                    label: "Nama Lengkap",
                    placeholder: "Masukkan Nama Lengkap"
                },
                col: 3
            },
            gender: {
                type: "select",
                selectOptions: genders,
                required: true,
                value: initialValues?.gender || "",
                options: {
                    name: "gender",
                    label: "Jenis Kelamin",
                    placeholder: "Pilih Jenis Kelamin"
                },
                col: 3
            },
            birth_place: {
                type: "input",
                required: true,
                value: initialValues?.birth_place || "",
                options: {
                    type: "text",
                    name: "birth_place",
                    label: "Tempat Lahir",
                    placeholder: "Masukkan Tempat Lahir"
                },
                col: 3
            },
            birth_date: {
                type: "datepicker",
                required: true,
                value: initialValues?.birth_date || "",
                options: {
                    type: "text",
                    name: "birth_date",
                    label: "Tanggal Lahir",
                    placeholder: "Masukkan Tanggal Lahir",
                },
                col: 3
            },
            nuptk: {
                type: "input",
                required: false,
                value: initialValues?.nuptk || "",
                options: {
                    type: "number",
                    name: "nuptk",
                    label: "NUPTK",
                    placeholder: "Masukkan NUPTK (16 Digit)",
                    exactLength: 16
                },
                col: 2
            },
            nik: {
                type: "input",
                required: true,
                value: initialValues?.nik || "",
                options: {
                    type: "number",
                    name: "nik",
                    label: "NIK",
                    placeholder: "Masukkan NIK (16 Digit)",
                    exactLength: 16
                },
                col: 2
            },
            nip: {
                type: "input",
                required: true,
                value: initialValues?.nip || "",
                options: {
                    type: "number",
                    name: "nip",
                    label: "NIP",
                    placeholder: "Masukkan NIP"
                },
                col: 2
            },
            employment_status: {
                type: "input",
                required: true,
                value: initialValues?.employment_status || "",
                options: {
                    type: "text",
                    name: "employment_status",
                    label: "Status Kepegawaian",
                    placeholder: "Masukkan Status Kepegawaian"
                },
                col: 2
            },
            join_date: {
                type: "datepicker",
                required: true,
                value: initialValues?.join_date || "",
                options: {
                    type: "text",
                    name: "join_date",
                    label: "Tanggal Masuk",
                    placeholder: "Masukkan Tanggal Masuk",
                },
                col: 2
            },
            religion: {
                type: "select",
                selectOptions: religionOptions,
                required: true,
                value: initialValues?.religion || "",
                options: {
                    name: "religion",
                    label: "Agama",
                    placeholder: "Pilih Agama"
                },
                col: 2
            },
            marital_status: {
                type: "select",
                selectOptions: maritalStatuses,
                required: true,
                value: initialValues?.marital_status || "",
                options: {
                    name: "marital_status",
                    label: "Status Perkawinan",
                    placeholder: "Pilih Status Perkawinan"
                },
                col: 2
            },
            email: {
                type: "input",
                required: true,
                value: initialValues?.email || "",
                options: {
                    type: "text",
                    name: "email",
                    label: "E-Mail",
                    placeholder: "Masukkan E-Mail"
                },
                col: 2
            },
            phone: {
                type: "input",
                required: true,
                value: initialValues?.phone || "",
                options: {
                    type: "number",
                    name: "phone",
                    label: "Nomor Telepon",
                    placeholder: "Masukkan Nomor Telepon"
                },
                col: 2
            },
            education_level: {
                type: "select",
                selectOptions: educations,
                required: true,
                value: initialValues?.education_level || "",
                options: {
                    name: "education_level",
                    label: "Pendidikan Terakhir",
                    placeholder: "Pilih Pendidikan Terakhir",
                    placement: "top"
                },
                col: 2
            },
            major: {
                type: "input",
                required: true,
                value: initialValues?.major || "",
                options: {
                    type: "text",
                    name: "major",
                    label: "Program Studi Pendidikan",
                    placeholder: "Masukkan Program Studi Pendidikan"
                },
                col: 2
            },
            education_name: {
                type: "input",
                required: true,
                value: initialValues?.education_name || "",
                options: {
                    type: "text",
                    name: "education_name",
                    label: "Nama Sekolah / Universitas",
                    placeholder: "Masukkan Nama Sekolah / Universitas"
                },
                col: 2
            },
            address: {
                type: "textarea",
                required: true,
                value: initialValues?.address || "",
                options: {
                    name: "address",
                    label: "Alamat",
                    placeholder: "Masukkan Alamat",
                    rows: 4
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;