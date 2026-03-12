import enums from "@/lib/constant/enum"

const CreateFormData = (initialValues = {}, school) => {
    const gradeOptions = Object.entries(enums.class.grade[school?.level] || {}).map(([key, value]) => ({
        label: value,
        value: key
    }));

    return {
        format: {
            view: 'tabs',
            steps: [
                {
                    label: 'Mata Pelajaran',
                    title: 'Mata Pelajaran',
                    subtitle: 'Masukkan informasi mata pelajaran',
                    icon: 'fa6-solid:book',
                    keys: [
                        'subjectDesc',
                        'subjectCode',
                        'subjectCategory',
                    ]
                },
                {
                    label: 'Produk Digital',
                    title: 'Produk Digital',
                    subtitle: 'Masukkan informasi produk digital',
                    icon: 'fa6-solid:file',
                    keys: [
                        'subjectDataURL',
                        'subjectDataType',
                        'subjectDataDuration',
                    ]
                },
                {
                    label: 'Buku Teks',
                    title: 'Buku Teks',
                    subtitle: 'Masukkan informasi buku teks',
                    icon: 'fa6-solid:book-open',
                    keys: [
                        'subjectDataTextbooksTitle',
                        'subjectDataTextbooksAuthor',
                    ]
                },
                {
                    label: 'Lainnya',
                    title: 'Lainnya',
                    subtitle: 'Masukkan informasi lainnya',
                    icon: 'fa6-solid:ellipsis-h',
                    keys: [
                        'subjectDataSessionDuration',
                    ]
                },
            ]
        },
        items: {
            subjectDesc: {
                type: "input",
                required: true,
                value: initialValues?.subjectDesc || "",
                options: {
                    type: "text",
                    name: "subjectDesc",
                    label: "Nama Mata Pelajaran",
                    placeholder: "Masukkan Mata Pelajaran"
                },
                col: 1
            },
            subjectCode: {
                type: "input",
                required: true,
                value: initialValues?.subjectCode || "",
                options: {
                    type: "text",
                    name: "subjectCode",
                    label: "Kode Kurikulum",
                    placeholder: "Masukkan Kode Kurikulum"
                },
                col: 1
            },
            subjectCategory: {
                type: "select",
                selectOptions: [
                    { label: "Wajib", value: "MANDATORY" },
                    { label: "Peminatan", value: "INTEREST" },
                    { label: "Lainnya", value: "OTHERS" },
                ],
                required: true,
                value: initialValues?.subjectCategory || "",
                options: {
                    name: "subjectCategory",
                    label: "Kategori Mata Pelajaran",
                    placeholder: "Pilih Kategori Mata Pelajaran"
                },
                col: 1
            },
            subjectDataURL: {
                type: "input",
                required: false,
                value: initialValues?.subjectData?.digital?.url || "",
                options: {
                    type: "text",
                    name: "subjectDataURL",
                    label: "File URL",
                    placeholder: "Masukkan File URL"
                },
                col: 1
            },
            subjectDataType: {
                type: "input",
                required: false,
                value: initialValues?.subjectData?.digital?.type || "",
                options: {
                    type: "text",
                    name: "subjectDataType",
                    label: "Tipe File",
                    placeholder: "Masukkan Tipe File"
                },
                col: 2
            },
            subjectDataDuration: {
                type: "input",
                required: false,
                value: initialValues?.subjectData?.digital?.duration || "",
                options: {
                    type: "text",
                    name: "subjectDataDuration",
                    label: "Durasi",
                    placeholder: "Masukkan Durasi"
                },
                col: 2
            },
            subjectDataTextbooksTitle: {
                type: "input",
                required: false,
                value: initialValues?.subjectData?.textbooks?.title || "",
                options: {
                    type: "text",
                    name: "subjectDataTextbooksTitle",
                    label: "Judul",
                    placeholder: "Masukkan Judul"
                },
                col: 1
            },
            subjectDataTextbooksAuthor: {
                type: "input",
                required: false,
                value: initialValues?.subjectData?.textbooks?.author || "",
                options: {
                    type: "text",
                    name: "subjectDataTextbooksAuthor",
                    label: "Penulis",
                    placeholder: "Masukkan Penulis"
                },
                col: 1
            },
            subjectDataSessionDuration: {
                type: "input",
                required: true,
                value: initialValues?.subjectData?.sessionDuration || "",
                options: {
                    type: "number",
                    name: "subjectDataSessionDuration",
                    label: "Durasi Sesi (menit)",
                    placeholder: "Masukkan Durasi Sesi (menit)"
                },
                col: 1
            }
        }
    }
}

export default CreateFormData;