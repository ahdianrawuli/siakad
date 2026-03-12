const CreateFormData = (initialValues = {}) => {
    const today = new Date().toISOString().split("T")[0];

    return {
        format: {
            view: 'default'
        },
        items: {
            invoice_id: {
                type: "input",
                value: initialValues?.invoice?.id || "",
                options: {
                    type: "hidden",
                    name: "invoice_id"
                }
            },
            invoice_number: {
                type: "input",
                required: true,
                value: initialValues?.invoice?.invoice_number || "",
                options: {
                    type: "text",
                    name: "invoice_number",
                    label: "Invoice Number",
                    readonly: true
                },
                col: 3
            },
            payment_date: {
                type: "input",
                required: true,
                value: today || "",
                options: {
                    type: "text",
                    name: "payment_date",
                    label: "Tanggal Bayar",
                    readonly: true
                },
                col: 3
            },
            payment_method: {
                type: "input",
                required: true,
                value: "BANK TRANSFER" || "",
                options: {
                    type: "text",
                    name: "payment_method",
                    label: "Metode Pembayaran",
                    readonly: true
                },
                col: 3
            },
            bank_name: {
                type: "input",
                required: true,
                value: "",
                options: {
                    type: "text",
                    name: "bank_name",
                    label: "Nama Bank",
                    placeholder: "Masukkan Nama Bank"
                },
                col: 2
            },
            account_bank_name: {
                type: "input",
                required: true,
                value: "",
                options: {
                    type: "text",
                    name: "account_bank_name",
                    label: "Nama Pemilik Rekening",
                    placeholder: "Masukkan Nama Pemilik Rekening"
                },
                col: 2
            },
            account_bank_number: {
                type: "input",
                required: true,
                value: "",
                options: {
                    type: "number",
                    name: "account_bank_number",
                    label: "Nomor Rekening",
                    placeholder: "Masukkan Nomor Rekening"
                },
                col: 2
            },
            nominal_transfer: {
                type: "input",
                required: true,
                value: "",
                options: {
                    type: "number",
                    name: "nominal_transfer",
                    label: "Nominal Transfer",
                    placeholder: "Masukkan Nominal Transfer"
                },
                col: 2
            },
            payment_proof: {
                type: "file",
                required: true,
                value: "",
                options: {
                    type: "file",
                    name: "payment_proof",
                    label: "Bukti Transfer",
                    placeholder: "Masukkan Bukti Transfer"
                },
                col: 1
            },
        }
    }
};

export default CreateFormData;