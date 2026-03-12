const CreateFormData = (initialValues = {}) => ({
    format: {
        view: 'default'
    },
    items: {
        class_name: {
            type: "select",
            selectOptions: [],
            required: true,
            value: initialValues?.class?.id || 0,
            options: {
                name: "class_name",
                label: "Nama Ekstrakulikuler",
                placeholder: "Pilih Ekstrakulikuler"
            },
            col: 2
        },
        teacher_name: {
            type: "select",
            selectOptions: [],
            required: true,
            value: initialValues?.teacher?.id || 0,
            options: {
                name: "teacher_name",
                label: "Nama Guru",
                placeholder: "Pilih Guru"
            },
            col: 2
        },
    }
});

export default CreateFormData;