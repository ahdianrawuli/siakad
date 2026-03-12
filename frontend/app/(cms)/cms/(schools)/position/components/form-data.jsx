import enums from "@/lib/constant/enum";
import { ucwords } from "@/lib/utils"

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            position: {
                type: "input",
                required: true,
                value: initialValues?.position || "",
                options: {
                    type: "text",
                    name: "position",
                    label: "Posisi Staf",
                    placeholder: "Masukkan Posisi Staf"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;
