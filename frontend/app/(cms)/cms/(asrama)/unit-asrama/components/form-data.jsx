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
                    label: "Unit Asrama",
                    placeholder: "Masukkan Unit Asrama"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;