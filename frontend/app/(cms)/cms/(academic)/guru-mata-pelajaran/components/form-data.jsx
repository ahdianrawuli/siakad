import { options } from "@fullcalendar/core/preact";

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            teacher_name: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.fullName || "",
                options: {
                    name: "teacher_name",
                    label: "Nama Guru",
                    placeholder: "Pilih Nama Guru",
                },
                col: 1,
            },
            grade: {
                type: "input",
                value: initialValues?.grade || "",
                required: true,
                options: {
                    name: "grade",
                    label: "Jenjang/Kelas",
                    placeholder: "Masukkan Jenjang/Kelas",
                },
                col: 1,
            },
            subjects: {
                type: "select",
                selectOptions: [],
                value: initialValues?.subjects || [],
                options: {
                    name: "subjects",
                    label: "Mata Pelajaran",
                    placeholder: "Pilih Mata Pelajaran",
                },
                required: true,
                col: 1,
            },
        }
    }

};

export default CreateFormData;