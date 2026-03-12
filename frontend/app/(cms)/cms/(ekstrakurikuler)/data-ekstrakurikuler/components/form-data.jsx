import { options } from "@fullcalendar/core/preact";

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
                    label: "Nama Ekstrakurikuler",
                    placeholder: "Masukkan Nama Ekstrakurikuler"
                },
                col: 2,
            },
            order: {
                type: "input",
                required: false,
                value: initialValues?.order || "",
                options: {
                    type: "number",
                    name: "order",
                    label: "Urutan",
                    placeholder: "Masukkan Urutan Ekstrakurikuler"
                },
                col: 2,
            },
            description: {
                type: "textarea",
                required: false,
                value: initialValues?.description || "",
                options: {
                    name: "description",
                    label: "Deskripsi",
                    placeholder: "Masukkan Deskripsi Ekstrakurikuler",
                    rows: 4,
                },
                col: 1,
            },
            images: {
                type: "file",
                required: false,
                value: initialValues?.images || "",
                options: {
                    type: "file",
                    name: "images",
                    label: "Gambar Ekstrakurikuler",
                    placeholder: "Unggah Gambar Ekstrakurikuler",
                },
                option: {
                    accept: ".jpg,.jpeg,.png"
                },
                col: 1,
            },
        }
    }
};

export default CreateFormData;