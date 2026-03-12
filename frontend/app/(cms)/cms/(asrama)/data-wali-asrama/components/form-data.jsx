const CreateFormData = (initialValues = {}) => ({
    format: {
        view: 'default'
    },
    items: {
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
            col: 1
        },
    }
});

export default CreateFormData;