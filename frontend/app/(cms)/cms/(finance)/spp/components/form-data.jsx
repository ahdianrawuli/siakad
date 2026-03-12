import enums from "@/lib/constant/enum"

const CreateFormData = (initialValues = {}, school) => {
    const activeYear = school?.school_config?.active_academic_year || "2026/2027";
    const gradeOptions = Object.entries(enums.class.grade[school?.level] || {}).map(([key, value]) => ({
        label: value,
        value: key
    }));

    return {
        format: {
            view: "default",
        },
        items: {
            academic_year: {
                type: "input",
                required: true,
                value: initialValues?.academic_year || activeYear,
                options: {
                    type: "text",
                    name: "academic_year",
                    label: "Tahun Ajaran",
                    placeholder: "Contoh: 2026/2027",
                    readonly: true

                },
                col: 1,
            },
            grade: {
                type: "select",
                selectOptions: gradeOptions,
                required: true,
                value: initialValues?.grade ? String(initialValues.grade) : "",
                options: {
                    name: "grade",
                    label: "Tingkat (Kelas)",
                    placeholder: "Pilih tingkat kelas",
                },
                col: 1,
            },
            fee: {
                type: "input",
                required: true,
                value: initialValues?.fee || "",
                options: {
                    type: "number",
                    name: "fee",
                    label: "Biaya SPP (Rp)",
                    placeholder: "Masukkan nominal SPP",
                },
                col: 1,
            },
            program_study: {
                type: "input",
                required: false,
                value: initialValues?.program_study || "",
                options: {
                    type: "text",
                    name: "program_study",
                    label: "Program Studi (Opsional)",
                    placeholder: "Masukkan nama program studi (jika ada)",
                },
                col: 1,
            },
        },
    };
};

export default CreateFormData;
