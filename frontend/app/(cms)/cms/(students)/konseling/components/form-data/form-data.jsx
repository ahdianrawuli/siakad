import enums from "@/lib/constant/enum";

const CreateFormData = (initialValues = {}, school) => {
    const categoryOptions = Object.entries(enums.conseling.category).map(([key, level]) => ({
        value: key,
        label: level
    }))

    return {

        format: {
            view: 'default'
        },
        items: {
            student_name: {
                type: "select",
                required: true,
                selectOptions: initialValues?.selectOptions || [],
                value: initialValues?.student_id || "",
                options: {
                    name: "student_name",
                    label: "Nama Santri",
                    placeholder: "Masukkan Nama Santri",
                },
                col: 1,
            },
            date: {
                type: "datepicker",
                required: true,
                value: initialValues?.date || "",
                options: {
                    name: "date",
                    label: "Tanggal Konseling",
                    placeholder: "Masukkan Tanggal Konseling",
                },
                col: 2,
            },
            category: {
                type: "select",
                required: true,
                value: initialValues?.category || "",
                selectOptions: categoryOptions,
                options: {
                    name: "category",
                    label: "Kategori Konseling",
                    placeholder: "Pilih Kategori Konseling",
                },
                col: 2,
            },
            problem: {
                type: "textarea",
                required: true,
                value: initialValues?.problem || "",
                options: {
                    name: "problem",
                    label: "Permasalahan",
                    placeholder: "Jelaskan Permasalahan",
                    rows: 4,
                },
                col: 1,
            },
        }
    }
};

export default CreateFormData;