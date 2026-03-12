import enums from "@/lib/constant/enum";
import { ucwords } from "@/lib/utils"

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
                    label: "Nama Fasilitas",
                    placeholder: "Masukkan nama fasilitas",
                },
                col: 1
            },
            description: {
                type: "input",
                required: true,
                value: initialValues?.description || "",
                options: {
                    type: "text",
                    name: "description",
                    label: "Deskripsi",
                    placeholder: "Masukkan deskripsi",
                    rows: 2,
                },
                col: 1
            },
            order: {
                type: "input",
                required: true,
                value: Number(initialValues?.order) || 0,
                options: {
                    type: "number",
                    name: "order",
                    label: "Jumlah",
                    placeholder: "Masukkan jumlah fasilitas",
                },
                col: 1
            },
            image: {
                type: "file",
                required: true,
                value: initialValues?.image || null,
                options: {
                    type: "file",
                    name: "image",
                    label: "Gambar",
                    placeholder: "Unggah gambar fasilitas",
                },
                col: 1
            },
            school_id: {
                type: "input",
                required: true,
                value: initialValues?.school_id || "",
                options: {
                    type: "hidden",
                    name: "school_id",
                    label: "ID Sekolah",
                    placeholder: "Masukkan ID Sekolah",
                },
                col: 1
            }
        }
    }
};

export default CreateFormData;
