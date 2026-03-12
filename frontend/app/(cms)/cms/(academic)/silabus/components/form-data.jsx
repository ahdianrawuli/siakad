import { type } from "os";

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            syllabusName: {
                type: "input",
                required: true,
                value: initialValues?.syllabusName || "",
                options: {
                    type: "text",
                    name: "syllabusName",
                    label: "Nama Silabus",
                    placeholder: "Masukkan silabus"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;