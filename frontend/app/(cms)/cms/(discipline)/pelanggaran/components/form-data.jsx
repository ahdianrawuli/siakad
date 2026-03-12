import { rows } from "@unovis/ts/components/timeline/style";

const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            student_name: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.student_id || "",
                options: {
                    name: "student_name",
                    label: "Siswa",
                    placeholder: "Pilih Siswa",
                },
                col: 1,
            },
            violation_name: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.violation_id || "",
                options: {
                    name: "violation_name",
                    label: "Pelanggaran",
                    placeholder: "Pilih Jenis Pelanggaran",
                },
                col: 1,
            },
            commited_at: {
                type: "datepicker",
                required: true,
                value: initialValues?.committed_at || "",
                options: {
                    type: "text",
                    name: "commited_at",
                    label: "Tanggal Pelanggaran",
                    placeholder: "Masukkan Tanggal Pelanggaran",
                },
                col: 1,
            },
            sanction_effective_date: {
                type: "datepicker",
                required: false,
                value: initialValues?.sanction_effective_date || "",
                options: {
                    type: "text",
                    name: "sanction_effective_date",
                    label: "Mulai Sanksi",
                    placeholder: "Tanggal mulai sanksi",
                },
                col: 2,
            },
            sanction_end_date: {
                type: "datepicker",
                required: false,
                value: initialValues?.sanction_end_date || "",
                options: {
                    type: "text",
                    name: "sanction_end_date",
                    label: "Akhir Sanksi",
                    placeholder: "Tanggal akhir sanksi",
                },
                col: 2,
            },
            sanction: {
                type: "input",
                required: false,
                value: initialValues?.sanction || "",
                options: {
                    type: "text",
                    name: "sanction",
                    label: "Sanksi",
                    placeholder: "Masukkan Sanksi (opsional)",
                    rows: 3,
                },
                col: 1,
            },
        }
    }
};

export default CreateFormData;