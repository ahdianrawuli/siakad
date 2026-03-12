const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: "default",
        },
        items: {
            description: {
                type: "input",
                required: true,
                value: initialValues?.description || "",
                options: {
                    type: "text",
                    name: "description",
                    label: "Nama Pelanggaran",
                    placeholder: "Masukkan Nama Pelanggaran",
                },
                col: 1,
            },
            code: {
                type: "input",
                required: true,
                value: initialValues?.code || "",
                options: {
                    type: "text",
                    name: "code",
                    label: "Kode Pelanggaran",
                    placeholder: "Masukkan Kode Pelanggaran (contoh: R-5B)",
                },
                col: 1,
            },
            category: {
                type: "select",
                selectOptions: [
                    { label: "Ringan", value: "RINGAN" },
                    { label: "Sedang", value: "SEDANG" },
                    { label: "Berat", value: "BERAT" },
                ],
                required: true,
                value: initialValues?.category || "",
                options: {
                    name: "category",
                    label: "Kategori",
                    placeholder: "Pilih Kategori",
                },
                col: 2,
            },
            point: {
                type: "input",
                required: true,
                value: initialValues?.point || "",
                options: {
                    type: "number",
                    name: "point",
                    label: "Poin",
                    placeholder: "Masukkan Poin Pelanggaran",
                },
                col: 2,
            },
            recommend_sanction: {
                type: "textarea",
                required: false,
                value: initialValues?.recommendation_sanction || "",
                options: {
                    name: "recommend_sanction",
                    label: "Rekomendasi Sanksi",
                    placeholder: "Masukkan Rekomendasi Sanksi",
                    rows: 3,
                },
                col: 1,
            },
        },
    };
};

export default CreateFormData;
