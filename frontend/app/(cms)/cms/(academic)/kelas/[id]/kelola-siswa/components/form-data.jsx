export default function CreateFormData(initialValues = {}, classData = null) {
    return {
        items: {
            student_id: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.student_id || 0,
                options: {
                    name: "student_id",
                    label: "Nama Siswa",
                    placeholder: "Pilih Siswa"
                },
                col: 1
            },
        },
    };
}
