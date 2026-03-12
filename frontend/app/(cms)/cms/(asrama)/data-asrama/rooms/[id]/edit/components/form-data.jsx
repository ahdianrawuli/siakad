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
                    label: "Nama Kamar",
                    placeholder: "Masukkan Nama Kamar"
                },
                col: 1
            }
        }
    }
};

export default CreateFormData;