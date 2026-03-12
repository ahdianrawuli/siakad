const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            dormitory_name: {
                type: "input",
                required: true,
                value: initialValues?.name || "",
                options: {
                    type: "text",
                    name: "dormitory_name",
                    label: "Nama Asrama",
                    placeholder: "Masukkan Nama Asrama"
                },
                col: 1
            },
            dormitory_unit: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.dormitory_unit?.id || "",
                options: {
                    name: "dormitory_unit",
                    label: "Unit Asrama",
                    placeholder: "Pilih Unit Asrama"
                },
                col: 1
            },
            dormitory_teacher: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.dormitory_teacher?.id || "",
                options: {
                    name: "dormitory_teacher",
                    label: "Guru Asrama",
                    placeholder: "Pilih Guru Asrama"
                },
                col: 1
            }
        }
    }
};

export default CreateFormData;