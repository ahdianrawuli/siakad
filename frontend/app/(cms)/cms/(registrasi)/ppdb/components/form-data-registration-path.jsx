const CreateFormRegistrationPathData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            school_id: {
                type: "input",
                value: initialValues?.school_id || "",
                options: {
                    type: "hidden",
                    name: "school_id",
                },
            },
            name: {
                type: "input",
                required: true,
                value: initialValues?.name || "",
                options: {
                    type: "text",
                    name: "name",
                    label: "Nama Jalur Pendaftaran",
                    placeholder: "Masukkan Nama Jalur Pendaftaran"
                },
                col: 1
            },
            code: {
                type: "input",
                required: true,
                value: initialValues?.code || "",
                options: {
                    type: "text",
                    name: "code",
                    label: "Code Jalur Pendaftaran",
                    placeholder: "Masukkan Code Jalur Pendaftaran"
                },
                col: 1
            },
        }
    }
};

export default CreateFormRegistrationPathData;