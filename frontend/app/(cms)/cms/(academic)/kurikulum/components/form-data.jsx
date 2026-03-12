import { type } from "os";

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            curriculumCode: {
                type: "input",
                required: true,
                value: initialValues?.curriculumCode || "",
                options: {
                    type: "text",
                    name: "curriculumCode",
                    label: "Kode Kurikulum",
                    placeholder: "Masukkan Kode Kurikulum (ex: KUR2025)",
                },
                col: 2
            },
            curriculumDesc: {
                type: "input",
                required: true,
                value: initialValues?.curriculumDesc || "",
                options: {
                    type: "text",
                    name: "curriculumDesc",
                    label: "Nama Kurikulum",
                    placeholder: "Masukkan Kurikulum",
                },
                col: 2
            },
            academicYear: {
                type: "input",
                required: true,
                value: initialValues?.academicYear || "",
                options: {
                    type: "text",
                    name: "academicYear",
                    label: "Tahun Ajaran",
                    placeholder: "Pilih Tahun Ajaran",
                },
                col: 2
            },
            grade: {
                type: "input",
                required: true,
                value: initialValues?.grade || "",
                options: {
                    type: "number",
                    name: "grade",
                    label: "Tingkat",
                    placeholder: "Masukkan Tingkat",
                },
                col: 2
            },

            //  CURRICULUM CONFIG

            configStart: {
                type: "datepicker",
                required: true,
                value: initialValues?.curriculumConfig?.start || "",
                options: {
                    type: "text",
                    name: "configStart",
                    label: "Periode Mulai",
                    placeholder: "Masukkan Periode Mulai",
                    yearRange: { past: 60, future: 3 },

                },
                col: 2
            },
            configEnd: {
                type: "datepicker",
                required: true,
                value: initialValues?.curriculumConfig?.end || "",
                options: {
                    type: "text",
                    name: "configEnd",
                    label: "Periode Selesai",
                    placeholder: "Masukkan Periode Selesai",
                    yearRange: { past: 60, future: 3 },

                },
                col: 2
            },
            totalClass: {
                type: "input",
                required: true,
                value: initialValues?.curriculumConfig?.totalClass || "",
                options: {
                    type: "number",
                    name: "totalClass",
                    label: "Jumlah Kelas",
                    placeholder: "Masukkan jumlah kelas",
                },
                col: 2
            },
            isSeparateGender: {
                type: "select",
                selectOptions: [
                    { value: true, label: "Ya" },
                    { value: false, label: "Tidak" },
                ],
                required: true,
                value: initialValues?.curriculumConfig?.isSeparateGender ?? null,
                options: {
                    type: "text",
                    name: "isSeparateGender",
                    label: "Pisah Kelas Laki-laki/Perempuan",
                    placeholder: "Pilih opsi",
                },
                col: 2
            },
        }
    }
};

export default CreateFormData;