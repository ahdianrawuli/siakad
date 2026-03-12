const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            conseling_reject_reason: {
                type: "textarea",
                required: true,
                value: initialValues?.conseling_reject_reason || "",
                options: {
                    name: "conseling_reject_reason",
                    label: "Notes",
                    placeholder: "Masukkan Catatan Penolakan",
                    rows: 2
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;