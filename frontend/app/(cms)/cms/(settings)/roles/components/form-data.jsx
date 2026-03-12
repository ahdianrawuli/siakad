const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            name: {
                type: "input",
                required: true,
                value: initialValues?.name || "",
                options: {
                    type: "text",
                    name: "name",
                    label: "Nama Role",
                    placeholder: "Masukkan Nama Role"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;