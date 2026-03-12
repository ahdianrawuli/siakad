import enums from "@/lib/constant/enum";
import { ucwords, formatPhoneToLocal } from "@/lib/utils"

const CreateFormData = (initialValues = {}) => {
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
            name: {
                type: "input",
                required: true,
                value: initialValues?.name || "",
                options: {
                    type: "text",
                    name: "name",
                    label: "Nama Lengkap",
                    placeholder: "Masukkan Nama Lengkap"
                },
                col: 3
            },
            nip: {
                type: "input",
                required: true,
                value: initialValues?.nip || "",
                options: {
                    type: "text",
                    name: "nip",
                    label: "NIP (Nomor Induk Pegawai)",
                    placeholder: "Masukkan NIP (Nomor Induk Pegawai)"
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
            dob: {
                type: "datepicker",
                required: true,
                value: initialValues?.dob || "",
                options: {
                    type: "text",
                    name: "dob",
                    label: "Tanggal Lahir",
                    placeholder: "Masukkan Tanggal Lahir",
                },
                col: 3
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
            phone_number: {
                type: "input",
                required: true,
                value: initialValues?.phone_number ? formatPhoneToLocal(initialValues.phone_number) : "",
                options: {
                    type: "number",
                    name: "phone_number",
                    label: "Nomor Telepon",
                    placeholder: "Masukkan Nomor Telepon"
                },
                col: 2
            },
            position_id: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.position_id || "",
                options: {
                    name: "position_id",
                    label: "Posisi Staff",
                    placeholder: "Masukkan Posisi Staff"
                },
                col: 2
            },
            role_id: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.role?.id || "",
                options: {
                    name: "role_id",
                    label: "Role",
                    placeholder: "Pilih Role"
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
            sk_no: {
                type: "input",
                required: false,
                value: initialValues?.sk_no || "",
                options: {
                    type: "text",
                    name: "sk_no",
                    label: "Nomor SK",
                    placeholder: "Masukkan Nomor SK (boleh kosong)"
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
                    rows: 3
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;
