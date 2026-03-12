import { formatPhoneToLocal } from "@/lib/utils"

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            name: {
                type: "input",
                required: true,
                value: initialValues?.name || "",
                options: {
                    type: "text",
                    name: "name",
                    label: "Nama Lengkap",
                    placeholder: "Masukkan Nama Lengkap",
                    readonly: true
                },
                col: 2
            },
            role_id: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.role_id || "",
                options: {
                    name: "role_id",
                    label: "Role User",
                    placeholder: "Pilih Role User",
                    height: 187
                },
                col: 2
            },
            username: {
                type: "input",
                required: true,
                value: initialValues?.username || "",
                options: {
                    type: "text",
                    name: "username",
                    label: "Username",
                    placeholder: "Masukkan Username",
                    readonly: true
                },
                col: 2
            },
            entity: {
                type: "input",
                required: true,
                value: initialValues?.entity || "",
                options: {
                    type: "text",
                    name: "entity",
                    label: "Entity",
                    placeholder: "Masukkan Entity",
                    readonly: true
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
                    label: "Email",
                    placeholder: "Masukkan Email",
                    readonly: true
                },
                col: 2
            },
            phone_number: {
                type: "input",
                required: true,
                value: initialValues?.phone_number ? formatPhoneToLocal(initialValues?.phone_number) : "",
                options: {
                    type: "text",
                    name: "phone_number",
                    label: "No Handphone",
                    placeholder: "Masukkan No Handphone",
                    readonly: true
                },
                col: 2
            },
        }
    }
};

export default CreateFormData;
