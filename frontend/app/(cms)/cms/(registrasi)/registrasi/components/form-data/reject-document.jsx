const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            document_reject_note: {
                type: "textarea",
                required: true,
                value: initialValues?.document_reject_note || "",
                options: {
                    name: "document_reject_note",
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