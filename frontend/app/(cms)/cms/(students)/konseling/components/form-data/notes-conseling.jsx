const CreateFormData = (initialValues = {}) => {
    return {
        format: {
            view: 'default'
        },
        items: {
            notes: {
                type: "textarea",
                required: true,
                value: initialValues?.notes || "",
                options: {
                    name: "notes",
                    label: "Notes",
                    placeholder: "Masukkan Catatan Konseling",
                    rows: 4
                },
                col: 1
            },
            action_plan: {
                type: "textarea",
                required: true,
                value: initialValues?.action_plan || "",
                options: {
                    name: "action_plan",
                    label: "Rencana Tindak Lanjut",
                    placeholder: "Masukkan Rencana Tindak Lanjut",
                    rows: 4
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;