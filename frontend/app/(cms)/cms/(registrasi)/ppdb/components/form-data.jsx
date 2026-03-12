const CreateFormData = (numberOfPeriods = 1, initialValues = {}) => {
    console.log('INITIAL VALUES : ', initialValues)
    const form = {
        format: {
            view: "default",
            has_remove_grouping: false,
        },
        items: {
            ppdb_id: {
                type: "input",
                value: initialValues?.id || "",
                options: {
                    type: "hidden",
                    name: "ppdb_id",
                },
            },
            school_id: {
                type: "input",
                value: initialValues?.school_id || "2025",
                options: {
                    type: "hidden",
                    name: "school_id",
                },
            },
            academic_year: {
                type: "select",
                required: true,
                selectOptions: [],
                value: initialValues?.academic_year || "",
                options: {
                    type: "text",
                    name: "academic_year",
                    label: "Tahun Ajaran",
                    placeholder: "Masukkan Tahun Ajaran",
                },
                col: 1,
            },
        },
    };

    // 🔹 Loop berdasarkan jumlah periode
    for (let i = 1; i <= numberOfPeriods; i++) {
        const round = initialValues?.periods?.[i - 1] || {};

        form.items[`seperate_${i}`] = {
            type: "grouping",
            options: {
                label: `Gelombang ${i}`
            },
            col: 1
        };

        form.items[`period_${i}_id`] = {
            type: "input",
            value: round?.id || "",
            options: {
                type: "hidden",
                name: `period_${i}_id`,
            },
        };

        form.items[`period_${i}_name`] = {
            type: "input",
            required: true,
            value: round?.name || "",
            options: {
                type: "text",
                name: `period_${i}_name`,
                label: `Nama Gelombang`,
                placeholder: "Masukkan Nama Gelombang",
            },
            col: 2,
        };

        form.items[`period_${i}_price`] = {
            type: "input",
            required: true,
            value: round?.price || "",
            options: {
                type: "number",
                name: `period_${i}_price`,
                label: `Biaya Pendaftaran`,
                placeholder: "Masukkan Biaya Pendaftaran",
            },
            col: 2,
        };

        form.items[`period_${i}_start_period`] = {
            type: "datepicker",
            required: true,
            value: round?.start_period || "",
            options: {
                type: "text",
                name: `period_${i}_start_period`,
                label: `Mulai Periode`,
                placeholder: "Masukkan Mulai Periode",
                yearRange: { past: 60, future: 3 },
            },
            col: 2,
        };

        form.items[`period_${i}_end_period`] = {
            type: "datepicker",
            required: true,
            value: round?.end_period || "",
            options: {
                type: "text",
                name: `period_${i}_end_period`,
                label: `Akhir Periode`,
                placeholder: "Masukkan Akhir Periode",
                yearRange: { past: 60, future: 3 },
            },
            col: 2,
        };

        // 🔹 Admission Test (per periode juga)
        const test = round?.admission_test || {};

        form.items[`period_${i}_admission_test_date`] = {
            type: "datepicker",
            required: true,
            value: test?.date || "",
            options: {
                type: "text",
                name: `period_${i}_admission_test_date`,
                label: `Tanggal Ujian`,
                placeholder: "Masukkan Tanggal Ujian",
                yearRange: { past: 60, future: 3 },
            },
            col: 2,
        };

        form.items[`period_${i}_admission_test_time`] = {
            type: "timerange",
            required: true,
            value: test?.time || "",
            options: {
                type: "text",
                name: `period_${i}_admission_test_time`,
                label: `Waktu Ujian`,
                placeholder: "Masukkan Waktu Ujian",
            },
            col: 2,
        };

        form.items[`period_${i}_admission_test_mode`] = {
            type: "select",
            selectOptions: [
                { value: "offline", label: "Offline" },
                { value: "online", label: "Online" },
            ],
            required: true,
            value: test?.mode || "",
            options: {
                type: "text",
                name: `period_${i}_admission_test_mode`,
                label: `Metode Ujian`,
                placeholder: "Masukkan Metode Ujian",
                placement: "top",
            },
            col: 2,
        };

        form.items[`period_${i}_admission_test_location`] = {
            type: "input",
            required: true,
            value: test?.location || "",
            options: {
                type: "text",
                name: `period_${i}_admission_test_location`,
                label: `Lokasi Ujian`,
                placeholder: "Masukkan Lokasi Ujian",
            },
            col: 2,
        };
    }

    return form;
};

export default CreateFormData;