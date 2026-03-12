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
                value: initialValues?.subjectCode
                    ? {
                        code: initialValues.subjectCode,
                        description: initialValues.subjectDesc
                    }
                    : "",
                options: {
                    name: "subject_name",
                    label: "Nama Mata Pelajaran",
                    placeholder: "Pilih mata pelajaran"
                },
                col: 1
            },
            report_group: {
                type: "select",
                required: true,
                selectOptions: [
                    { label: "Kelompok A (Umum)", value: "Kelompok A (Umum)" },
                    { label: "Kelompok B (Umum)", value: "Kelompok B (Umum)" },
                    { label: "Kelompok C (Peminatan)", value: "Kelompok C (Peminatan)" },
                    { label: "Pilihan Lintas Minat dan/Atau Pendalaman Minat", value: "Pilihan Lintas Minat dan/Atau Pendalaman Minat" },
                    { label: "Kelompok D (Muatan Lokal)", value: "Kelompok D (Muatan Lokal)" }

                ],
                value: initialValues?.reportGroup || "",
                options: {
                    name: "report_group",
                    label: "Kelompok Rapor",
                    placeholder: "Pilih kelompok rapor"
                },
                col: 2
            },
            grade_group: {
                type: "select",
                required: true,
                selectOptions: [
                    { label: "Pengetahuan", value: "Pengetahuan" },
                    { label: "Keterampilan", value: "Keterampilan" },

                ],
                value: initialValues?.gradeGroup || "",
                options: {
                    name: "grade_group",
                    label: "Kelompok Nilai",
                    placeholder: "Pilih kelompok nilai"
                },
                col: 2
            },
            subject_grade: {
                type: "input",
                required: true,
                value: initialValues?.subjectGrade || "",
                options: {
                    type: "number",
                    name: "subject_grade",
                    label: "Nilai",
                    placeholder: "0-100",
                },
                col: 2
            },
            subject_predicate: {
                type: "input",
                required: true,
                value: initialValues?.subjectPredicate || "",
                options: {
                    type: "text",
                    name: "subject_predicate",
                    label: "Predikat",
                    placeholder: "Predikat nilai (A, B, C, D)"
                },
                col: 2
            },
            grade_description: {
                type: "input",
                required: false,
                value: initialValues?.gradeDescription || "",
                options: {
                    type: "text",
                    name: "grade_description",
                    label: "Deskripsi Nilai",
                    placeholder: "Masukkan deskripsi penilaian"
                },
                col: 1
            }
        }
    }
};

export default CreateFormData;