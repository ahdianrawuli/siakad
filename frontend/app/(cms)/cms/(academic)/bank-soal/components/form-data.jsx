import { type } from "os";

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            questionName: {
                type: "input",
                required: true,
                value: initialValues?.questionName || "",
                options: {
                    type: "text",
                    name: "questionName",
                    label: "Nama Pertanyaan",
                    placeholder: "Masukkan Pertanyaan"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;