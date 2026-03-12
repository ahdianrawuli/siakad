import enums from "@/lib/constant/enum";
import { ucwords } from "@/lib/utils"

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            decree: {
                type: "file",
                required: true,
                value: "",
                options: {
                    type: "file",
                    name: "decree",
                    label: "Surat Keputusan",
                    placeholder: "Masukkan Surat Keputusan"
                },
                col: 1
            },
            notes: {
                type: "textarea",
                required: true,
                value: initialValues?.notes || "",
                options: {
                    name: "notes",
                    label: "Notes",
                    placeholder: "Pilih Notes",
                    rows: 2
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;