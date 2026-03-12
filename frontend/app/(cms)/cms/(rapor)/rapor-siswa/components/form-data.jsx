import enums from "@/lib/constant/enum"

const CreateFormData = (initialValues = {}, school) => {
    const activeYear = school?.school_config?.active_academic_year || "2026/2027";

    const gradeOptions = Object.entries(enums.class.grade[school?.level] || {}).map(([key, value]) => ({
        label: value,
        value: key
    }));

    return {

        format: {
            view: 'default'
        },
        items: {
            student_name: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.student_name || "",
                options: {
                    name: "student_name",
                    label: "Nama Siswa",
                    placeholder: "Masukkan Nama Siswa"
                },
                col: 1
            },
            class_grade: {
                type: "select",
                required: true,
                value: initialValues?.class_grade || "",
                options: {
                    name: "class_grade",
                    label: "Jenjang/Kelas",
                    placeholder: "Pilih Jenjang/Kelas",
                    data: gradeOptions
                },
                col: 1
            },
        }
    };
};

export default CreateFormData;