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
            class_name: {
                type: "input",
                required: true,
                value: initialValues?.class_name || "",
                options: {
                    type: "text",
                    name: "class_name",
                    label: "Nama Kelas",
                    placeholder: "Masukkan Nama Kelas"
                },
                col: 1
            },
            class_grade: {
                type: "select",
                selectOptions: gradeOptions,
                required: true,
                value: initialValues?.class_grade ? String(initialValues.class_grade) : "",
                options: {
                    name: "class_grade",
                    label: "Tingkat Kelas",
                    placeholder: "Masukkan Tingkat Kelas"
                },
                col: 1
            },
            program_study: {
                type: "input",
                required: true,
                value: initialValues?.program_study || "",
                options: {
                    type: "text",
                    name: "program_study",
                    label: "Program Studi",
                    placeholder: "Masukkan Program Studi"
                },
                col: 1
            },
            academic_year: {
                type: "input",
                required: true,
                value: initialValues?.academic_year || activeYear,
                options: {
                    type: "text",
                    name: "academic_year",
                    label: "Tahun Ajaran",
                    placeholder: "Masukkan Tahun Ajaran",
                    readonly: true
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;