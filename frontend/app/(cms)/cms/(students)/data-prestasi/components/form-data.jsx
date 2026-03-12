import enums from "@/lib/constant/enum";

const CreateFormData = (initialValues = {}) => {

    const levelOptions = Object.entries(enums.achievement.level).map(([key, level]) => ({
        value: key,
        label: level
    }))

    const categoryOptions = Object.entries(enums.achievement.category).map(([key, category]) => ({
        value: key,
        label: category
    }))

    return {
        format: {
            view: "default",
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
            title: {
                type: "input",
                required: true,
                value: initialValues?.title || "",
                options: {
                    type: "text",
                    name: "title",
                    label: "Judul Prestasi",
                    placeholder: "Masukkan Judul Prestasi",
                },
                col: 1,
            },
            date: {
                type: "datepicker",
                required: true,
                value: initialValues?.date || "",
                options: {
                    name: "date",
                    label: "Tanggal Prestasi",
                    placeholder: "Pilih Tanggal Prestasi",
                },
                col: 2,
            },
            category: {
                type: "select",
                selectOptions: categoryOptions,
                required: true,
                value: initialValues?.category || "",
                options: {
                    name: "category",
                    label: "Kategori Prestasi",
                    placeholder: "Pilih Kategori Prestasi",
                },
                col: 2,
            },
            level: {
                type: "select",
                selectOptions: levelOptions,
                required: true,
                value: initialValues?.level || "",
                options: {
                    name: "level",
                    label: "Tingkat Prestasi",
                    placeholder: "Masukkan Tingkat Prestasi",
                },
                col: 2,
            },
            field: {
                type: "input",
                required: true,
                value: initialValues?.field || "",
                options: {
                    type: "text",
                    name: "field",
                    label: "Bidang Prestasi",
                    placeholder: "Masukkan Bidang Prestasi",
                },
                col: 2,
            },
            organizer: {
                type: "input",
                required: true,
                value: initialValues?.organizer || "",
                options: {
                    type: "text",
                    name: "organizer",
                    label: "Penyelenggara",
                    placeholder: "Masukkan Penyelenggara",
                },
                col: 2,
            },
            rank: {
                type: "input",
                required: true,
                value: initialValues?.rank || "",
                options: {
                    type: "text",
                    name: "rank",
                    label: "Peringkat",
                    placeholder: "Masukkan Peringkat",
                },
                col: 2,
            },
            description: {
                type: "textarea",
                required: false,
                value: initialValues?.description || "",
                options: {
                    name: "description",
                    label: "Deskripsi Prestasi",
                    placeholder: "Masukkan Deskripsi Prestasi",
                    rows: 4,
                },
                col: 1,
            },
            evidence: {
                type: "file",
                required: false,
                value: initialValues?.evidence || null,
                options: {
                    type: "file",
                    name: "evidence",
                    label: "Dokumen Bukti Prestasi",
                    placeholder: "Unggah Bukti Prestasi",
                },
                option: {
                    accept: ".jpg,.jpeg,.png,.pdf"
                },
                col: 1,
            },
        },
    };
};

export default CreateFormData;
