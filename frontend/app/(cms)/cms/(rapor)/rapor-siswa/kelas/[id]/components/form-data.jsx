import enums from "@/lib/constant/enum"
import { type } from "os";

const CreateFormData = (initialValues = {}) => {

    return {

        format: {
            view: 'default'
        },
        items: {
            subject_name: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.subject_name || "",
                options: {
                    name: "subject_name",
                    label: "Nama Mata Pelajaran",
                    placeholder: "Masukkan Nama Mata Pelajaran"
                },
                col: 1
            },
            subject_grade: {
                type: "input",
                required: true,
                value: initialValues?.subject_grade || "",
                options: {
                    type: "number",
                    name: "subject_grade",
                    label: "Nilai Mata Pelajaran",
                    placeholder: "0-100"
                },
                col: 2
            },
            subject_predicate: {
                type: "input",
                required: true,
                value: initialValues?.subject_predicate || "",
                options: {
                    type: "text",
                    name: "subject_predicate",
                    label: "Predikat",
                    placeholder: "Masukkan Predikat"
                },
                col: 2
            },
            subject_remarks: {
                type: "input",
                required: false,
                value: initialValues?.subject_remarks || "",
                options: {
                    type: "text",
                    name: "subject_remarks",
                    label: "Keterangan",
                    placeholder: "Masukkan Keterangan"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;