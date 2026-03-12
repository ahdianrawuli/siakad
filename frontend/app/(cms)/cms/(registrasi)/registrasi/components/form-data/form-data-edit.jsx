import enums from "@/lib/constant/enum"

const CreateFormData = (initialValues = {}) => {
    const EducationOptions = Object.entries(enums.education || {}).map(([key, value]) => ({
        label: value,
        value: key
    }));

    const OccupationsOptions = Object.entries(enums.parent.occupations || {}).map(([key, value]) => ({
        label: value,
        value: key
    }));

    const IncomeRangeOptions = Object.entries(enums.parent.incomeRanges || {}).map(([key, value]) => ({
        label: value,
        value: key
    }));

    const siblings_student = initialValues?.siblings_student || [];

    const father =
        initialValues?.guardians?.find(g => g.relationship === "FATHER")?.parent || {};

    const mother =
        initialValues?.guardians?.find(g => g.relationship === "MOTHER")?.parent || {};

    const wali =
        initialValues?.guardians?.find(g => g.relationship === "OTHER")?.parent || null

    return {
        format: {
            view: 'tabs',
            steps: [
                {
                    label: 'options',
                    title: 'Administrasi',
                    icon: 'material-symbols:book-outline-rounded',
                    keys: [
                        'entry_year',
                        'ppdb_id',
                        'religion',
                        'father_gender',
                        'mother_gender',
                        'school_id',
                        'registration_path',
                        'test_location',
                        'phone_number'
                    ]
                },
                {
                    label: 'data',
                    title: 'Data Calon Santri',
                    subtitle: 'Masukkan Data Calon Santri',
                    icon: 'fluent:book-information-24-regular',
                    keys: [
                        'photo',
                        'name',
                        'gender',
                        'place_of_birth',
                        'date_of_birth',
                        'address',
                        'province',
                        'city',
                        'district',
                        'village',
                        'postal_code',
                        'birth_order',
                        'number_of_siblings',
                        'source',
                        'siblings_in_school',
                        'siblings_name',
                        'siblings_level',
                    ]
                },
                {
                    label: 'history',
                    title: 'Riwayat Pendidikan',
                    subtitle: 'Riwayat Pendidikan Calon Santri',
                    icon: 'ph:student-duotone',
                    keys: [
                        'school_origin',
                        'school_origin_npsn',
                        'nisn',
                        'no_kk',
                        'nik',
                    ]
                },
                {
                    label: 'parent',
                    title: 'Data Pribadi Orang Tua / Wali',
                    subtitle: 'Masukkan Data Pribadi Orang Tua / Wali Calon Santri',
                    icon: 'ri:parent-line',
                    groups: [
                        {
                            label: 'Ayah',
                            keys: [
                                'father_id',
                                'father_name',
                                'father_education',
                                'father_nik',
                                'father_phone_number',
                                'father_email',
                                'father_place_of_birth',
                                'father_date_of_birth',
                                'father_address',
                                'father_province',
                                'father_city',
                                'father_district',
                                'father_village',
                                'father_postal_code',
                                'father_job',
                                'father_income_per_month',
                            ]
                        },
                        {
                            label: 'Ibu',
                            keys: [
                                'mother_id',
                                'mother_name',
                                'mother_education',
                                'mother_nik',
                                'mother_phone_number',
                                'mother_email',
                                'mother_place_of_birth',
                                'mother_date_of_birth',
                                'mother_address',
                                'mother_province',
                                'mother_city',
                                'mother_district',
                                'mother_village',
                                'mother_postal_code',
                                'mother_job',
                                'mother_income_per_month',
                            ]
                        },
                        {
                            label: 'Wali',
                            keys: [
                                'with_wali',
                                'wali_id',
                                'wali_name',
                                'wali_education',
                                'wali_nik',
                                'wali_gender',
                                'wali_phone_number',
                                'wali_email',
                                'wali_place_of_birth',
                                'wali_date_of_birth',
                                'wali_address',
                                'wali_province',
                                'wali_city',
                                'wali_district',
                                'wali_village',
                                'wali_postal_code',
                                'wali_job',
                                'wali_income_per_month',
                            ]
                        }
                    ],
                }
            ]
        },
        items: {
            entry_year: {
                type: "input",
                value: initialValues?.entry_year || "",
                options: {
                    type: "hidden",
                    name: "entry_year"
                }
            },
            ppdb_id: {
                type: "input",
                value: initialValues?.registrations?.ppdb_id || "",
                options: {
                    type: "hidden",
                    name: "ppdb_id"
                }
            },
            religion: {
                type: "input",
                value: initialValues?.religion || "ISLAM",
                options: {
                    type: "hidden",
                    name: "religion"
                }
            },
            father_gender: {
                type: "input",
                value: 'LAKI_LAKI',
                options: {
                    type: "hidden",
                    name: "father_gender",
                },
            },
            mother_gender: {
                type: "input",
                value: 'PEREMPUAN',
                options: {
                    type: "hidden",
                    name: "mother_gender",
                },
            },
            school_id: {
                type: "input",
                value: initialValues?.school_id || "",
                options: {
                    name: "school_id",
                    type: "hidden",
                },
                col: 1
            },
            registration_path: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.registrations?.registration_path || "",
                options: {
                    name: "registration_path",
                    label: "Jalur Pendaftaran",
                    placeholder: "Pilih Jalur Pendaftaran"
                },
                col: 1
            },
            test_location: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.registrations?.test_location || "",
                options: {
                    name: "test_location",
                    label: "Tempat Tes Seleksi",
                    placeholder: "Pilih Tempat Tes Seleksi"
                },
                col: 1
            },
            phone_number: {
                type: "input",
                value: initialValues?.phone_number || "",
                options: {
                    type: "number",
                    name: "phone_number",
                    label: "Nomor Handphone yang akan digabungkan ke dalam Grup WA Calon Santri Baru",
                    placeholder: "Masukkan Nomor Handphone (No HP untuk menerima konfirmasi pendaftaran)"
                },
                col: 1
            },
            photo: {
                type: "input",
                required: false,
                value: initialValues?.photo || "",
                options: {
                    type: "hidden",
                    name: "photo",
                },
                col: 1
            },
            name: {
                type: "input",
                required: true,
                value: initialValues?.name || "",
                options: {
                    type: "text",
                    name: "name",
                    label: "Nama Lengkap",
                    placeholder: "Masukkan Nama Lengkap",
                    uppercase: true
                },
                col: 2
            },
            gender: {
                type: "select",
                selectOptions: [
                    { value: "LAKI_LAKI", label: "LAKI-LAKI" },
                    { value: "PEREMPUAN", label: "PEREMPUAN" }
                ],
                required: true,
                value: initialValues?.gender || "",
                options: {
                    name: "gender",
                    label: "Jenis Kelamin",
                    placeholder: "Pilih Jenis Kelamin"
                },
                col: 2
            },
            place_of_birth: {
                type: "input",
                required: true,
                value: initialValues?.place_of_birth || "",
                options: {
                    type: "text",
                    name: "place_of_birth",
                    label: "Tempat Lahir",
                    placeholder: "Masukkan Tempat Lahir",
                    uppercase: true
                },
                col: 2
            },
            date_of_birth: {
                type: "datepicker",
                required: true,
                value: initialValues?.date_of_birth || "",
                options: {
                    type: "text",
                    name: "date_of_birth",
                    label: "Tanggal Lahir",
                    placeholder: "Masukkan Tanggal Lahir",
                },
                col: 2
            },
            address: {
                type: "textarea",
                required: true,
                value: initialValues?.address || "",
                options: {
                    name: "address",
                    label: "Alamat",
                    placeholder: "Masukkan Alamat",
                    rows: 4,
                    uppercase: true,

                },
                col: 1
            },
            province: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.province?.id || 0,
                options: {
                    name: "province",
                    label: "Provinsi",
                    placeholder: "Pilih Provinsi"
                },
                col: 2
            },
            city: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.city?.id || 0,
                options: {
                    name: "city",
                    label: "Kabupaten / Kota",
                    placeholder: "Pilih Kabupaten / Kota"
                },
                col: 2
            },
            district: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.district?.id || 0,
                options: {
                    name: "district",
                    label: "Kecamatan",
                    placeholder: "Pilih Kecamatan"
                },
                col: 3
            },
            village: {
                type: "select",
                selectOptions: [],
                required: true,
                value: initialValues?.village?.id || 0,
                options: {
                    name: "village",
                    label: "Kelurahan",
                    placeholder: "Pilih Kelurahan"
                },
                col: 3
            },
            postal_code: {
                type: "input",
                required: false,
                value: initialValues?.postal_code || "",
                options: {
                    type: "number",
                    name: "postal_code",
                    label: "Kode POS",
                    placeholder: "Masukkan Kode POS",
                    exactLength: 5
                },
                col: 3
            },
            birth_order: {
                type: "input",
                required: true,
                value: initialValues?.birth_order || "",
                options: {
                    type: "number",
                    name: "birth_order",
                    label: "Anak Ke -",
                    placeholder: "Masukkan Anak Ke - "
                },
                col: 2
            },
            number_of_siblings: {
                type: "input",
                required: true,
                value: initialValues?.number_of_siblings || "0",
                options: {
                    type: "number",
                    name: "number_of_siblings",
                    label: "Jumlah Bersaudara",
                    placeholder: "Masukkan Jumlah Bersaudara"
                },
                col: 2
            },
            siblings_in_school: {
                type: "select",
                selectOptions: [
                    { value: "YA", label: "ADA" },
                    { value: "TIDAK", label: "TIDAK ADA" }
                ],
                required: true,
                value: siblings_student.length !== 0 ? 'YA' : 'TIDAK' || "",
                options: {
                    name: "siblings_in_school",
                    label: "Ada Saudara yang Sedang Mondok di Ponpes Parabek?",
                    placeholder: "Pilih Apakah Ada Saudara Mondok"
                },
                col: 3
            },
            siblings_name: {
                type: "input",
                required: true,
                value: siblings_student.length !== 0 ? siblings_student?.[0]?.name : "-" || "-",
                options: {
                    type: "text",
                    name: "siblings_name",
                    label: "Nama Saudara",
                    placeholder: "Masukkan Nama Saudara",
                    uppercase: true
                },
                col: 3
            },
            siblings_level: {
                type: "input",
                required: true,
                value: siblings_student.length !== 0 ? siblings_student?.[0].level : "-" || "-",
                options: {
                    type: "text",
                    name: "siblings_level",
                    label: "Kelas Saudara",
                    placeholder: "Masukkan Kelas Saudara",
                    uppercase: true
                },
                col: 3
            },
            school_origin: {
                type: "input",
                required: true,
                value: initialValues?.school_origin || "",
                options: {
                    type: "text",
                    name: "school_origin",
                    label: "Sekolah Asal",
                    placeholder: "Masukkan Sekolah Asal",
                    uppercase: true
                },
                col: 2
            },
            school_origin_npsn: {
                type: "input",
                required: true,
                value: initialValues?.school_origin_npsn || "",
                options: {
                    type: "number",
                    name: "school_origin_npsn",
                    label: "NPSN Sekolah Asal",
                    placeholder: "Masukkan NPSN Sekolah Asal (8 Digit)",
                    exactLength: 8
                },
                col: 2
            },
            nisn: {
                type: "input",
                required: true,
                value: initialValues?.nisn || "",
                options: {
                    type: "number",
                    name: "nisn",
                    label: "NISN",
                    placeholder: "Masukkan NISN (10 Digit)",
                    exactLength: 10,

                },
                col: 3
            },
            no_kk: {
                type: "input",
                required: true,
                value: initialValues?.no_kk || "",
                options: {
                    type: "number",
                    name: "no_kk",
                    label: "No KK",
                    placeholder: "Masukkan No KK (16 Digit)",
                    exactLength: 16
                },
                col: 3
            },
            nik: {
                type: "input",
                required: true,
                value: initialValues?.nik || "",
                options: {
                    type: "number",
                    name: "nik",
                    label: "NIK",
                    placeholder: "Masukkan NIK (16 Digit)",
                    exactLength: 16
                },
                col: 3
            },
            father_id: {
                type: "hidden",
                value: father?.id || initialValues?.father_id || "",
            },
            father_name: {
                type: "input",
                required: true,
                value: father?.name || initialValues?.father_name || "",
                options: {
                    type: "text",
                    name: "father_name",
                    label: "Nama",
                    placeholder: "Masukkan Nama",
                    uppercase: true
                },
                col: 2
            },
            father_education: {
                type: "select",
                selectOptions: EducationOptions,
                required: true,
                value: father.education || initialValues?.father_education || "",
                options: {
                    name: "father_education",
                    label: "Pendidikan",
                    placeholder: "Pilih Pendidikan"
                },
                col: 2
            },
            father_nik: {
                type: "input",
                required: true,
                value: father.nik || initialValues?.father_nik || "",
                options: {
                    type: "number",
                    name: "father_nik",
                    label: "NIK",
                    placeholder: "Masukkan NIK (16 Digit)",
                    exactLength: 16,
                    uppercase: true
                },
                col: 2
            },
            father_phone_number: {
                type: "input",
                required: true,
                value: father?.phone_number || initialValues?.father_phone_number || "",
                options: {
                    type: "number",
                    name: "father_phone_number",
                    label: "Nomor Handphone Ayah",
                    placeholder: "Masukkan Nomor Handphone Ayah"
                },
                col: 2
            },
            father_email: {
                type: "input",
                required: true,
                value: father?.email || initialValues?.father_email || "",
                options: {
                    type: "text",
                    name: "father_email",
                    label: "Email",
                    placeholder: "Masukkan Email"
                },
                col: 3
            },
            father_place_of_birth: {
                type: "input",
                required: true,
                value: father?.place_of_birth || initialValues?.father_place_of_birth || "",
                options: {
                    type: "text",
                    name: "father_place_of_birth",
                    label: "Tempat Lahir",
                    placeholder: "Masukkan Tempat Lahir",
                    uppercase: true
                },
                col: 3
            },
            father_date_of_birth: {
                type: "datepicker",
                required: true,
                value: father?.date_of_birth || initialValues?.father_date_of_birth || "",
                options: {
                    type: "text",
                    name: "father_date_of_birth",
                    label: "Tanggal Lahir",
                    placeholder: "Masukkan Tanggal Lahir",
                },
                col: 3
            },
            father_address: {
                type: "textarea",
                required: true,
                value: father?.address || initialValues?.father_address || "",
                options: {
                    name: "father_address",
                    label: "Alamat",
                    placeholder: "Masukkan Alamat",
                    rows: 2,
                    uppercase: true
                },
                col: 1
            },
            father_province: {
                type: "select",
                selectOptions: [],
                required: true,
                value: father?.province?.id || 0,
                options: {
                    name: "father_province",
                    label: "Provinsi",
                    placeholder: "Pilih Provinsi"
                },
                col: 2
            },
            father_city: {
                type: "select",
                selectOptions: [],
                required: true,
                value: father?.city?.id || 0,
                options: {
                    name: "father_city",
                    label: "Kabupaten / Kota",
                    placeholder: "Pilih Kabupaten / Kota"
                },
                col: 2
            },
            father_district: {
                type: "select",
                selectOptions: [],
                required: true,
                value: father?.district?.id || 0,
                options: {
                    name: "father_district",
                    label: "Kecamatan",
                    placeholder: "Pilih Kecamatan"
                },
                col: 3
            },
            father_village: {
                type: "select",
                selectOptions: [],
                required: true,
                value: father?.village?.id || 0,
                options: {
                    name: "father_village",
                    label: "Kelurahan",
                    placeholder: "Pilih Kelurahan"
                },
                col: 3
            },
            father_postal_code: {
                type: "input",
                required: false,
                value: father?.postal_code || "",
                options: {
                    type: "number",
                    name: "father_postal_code",
                    label: "Kode POS",
                    placeholder: "Masukkan Kode POS",
                    exactLength: 5
                },
                col: 3
            },
            father_job: {
                type: "select",
                required: true,
                selectOptions: OccupationsOptions,
                value: father?.job || "",
                options: {
                    name: "father_job",
                    label: "Pekerjaan",
                    placeholder: "Masukkan Pekerjaan"
                },
                col: 2
            },
            father_income_per_month: {
                type: "select",
                required: true,
                selectOptions: IncomeRangeOptions,
                value: father?.income_per_month || "",
                options: {
                    name: "father_income_per_month",
                    label: "Penghasilan (Bulanan)",
                    placeholder: "Masukkan Penghasilan (Bulanan)"
                },
                col: 2
            },
            mother_id: {
                type: "hidden",
                value: mother?.id || initialValues?.mother_id || "",
            },
            mother_name: {
                type: "input",
                required: true,
                value: mother?.name || "",
                options: {
                    type: "text",
                    name: "mother_name",
                    label: "Nama",
                    placeholder: "Masukkan Nama",
                    uppercase: true
                },
                col: 2
            },
            mother_education: {
                type: "select",
                selectOptions: EducationOptions,
                required: true,
                value: mother?.education || "",
                options: {
                    name: "mother_education",
                    label: "Pendidikan",
                    placeholder: "Pilih Pendidikan"
                },
                col: 2
            },
            mother_nik: {
                type: "input",
                required: true,
                value: mother?.nik || "",
                options: {
                    type: "number",
                    name: "mother_nik",
                    label: "NIK",
                    placeholder: "Masukkan NIK (16 Digit)",
                    exactLength: 16
                },
                col: 2
            },
            mother_phone_number: {
                type: "input",
                required: true,
                value: mother?.phone_number || "",
                options: {
                    type: "number",
                    name: "mother_phone_number",
                    label: "Nomor Telepon",
                    placeholder: "Masukkan Nomor Telepon"
                },
                col: 2
            },
            mother_email: {
                type: "input",
                required: true,
                value: mother?.email || "",
                options: {
                    type: "text",
                    name: "mother_email",
                    label: "Email",
                    placeholder: "Masukkan Email"
                },
                col: 3
            },
            mother_place_of_birth: {
                type: "input",
                required: true,
                value: mother?.place_of_birth || "",
                options: {
                    type: "text",
                    name: "mother_place_of_birth",
                    label: "Tempat Lahir",
                    placeholder: "Masukkan Tempat Lahir",
                    uppercase: true
                },
                col: 3
            },
            mother_date_of_birth: {
                type: "datepicker",
                required: true,
                value: mother?.date_of_birth || "",
                options: {
                    type: "text",
                    name: "mother_date_of_birth",
                    label: "Tanggal Lahir",
                    placeholder: "Masukkan Tanggal Lahir",
                },
                col: 3
            },
            mother_address: {
                type: "textarea",
                required: true,
                value: mother?.address || "",
                options: {
                    name: "mother_address",
                    label: "Alamat",
                    placeholder: "Masukkan Alamat",
                    rows: 2,
                    uppercase: true
                },
                col: 1
            },
            mother_province: {
                type: "select",
                selectOptions: [],
                required: true,
                value: mother?.province?.id || 0,
                options: {
                    name: "mother_province",
                    label: "Provinsi",
                    placeholder: "Pilih Provinsi"
                },
                col: 2
            },
            mother_city: {
                type: "select",
                selectOptions: [],
                required: true,
                value: mother?.city?.id || 0,
                options: {
                    name: "mother_city",
                    label: "Kabupaten / Kota",
                    placeholder: "Pilih Kabupaten / Kota"
                },
                col: 2
            },
            mother_district: {
                type: "select",
                selectOptions: [],
                required: true,
                value: mother?.district?.id || 0,
                options: {
                    name: "mother_district",
                    label: "Kecamatan",
                    placeholder: "Pilih Kecamatan"
                },
                col: 3
            },
            mother_village: {
                type: "select",
                selectOptions: [],
                required: true,
                value: mother?.village?.id || 0,
                options: {
                    name: "mother_village",
                    label: "Kelurahan",
                    placeholder: "Pilih Kelurahan"
                },
                col: 3
            },
            mother_postal_code: {
                type: "input",
                required: false,
                value: mother?.postal_code || "",
                options: {
                    type: "number",
                    name: "mother_postal_code",
                    label: "Kode POS",
                    placeholder: "Masukkan Kode POS",
                    exactLength: 5
                },
                col: 3
            },
            mother_job: {
                type: "select",
                required: true,
                selectOptions: OccupationsOptions,
                value: mother?.job || "",
                options: {
                    name: "mother_job",
                    label: "Pekerjaan",
                    placeholder: "Masukkan Pekerjaan"
                },
                col: 2
            },
            mother_income_per_month: {
                type: "select",
                required: true,
                selectOptions: IncomeRangeOptions,
                value: mother?.income_per_month || "",
                options: {
                    name: "mother_income_per_month",
                    label: "Penghasilan (Bulanan)",
                    placeholder: "Masukkan Penghasilan (Bulanan)"
                },
                col: 2
            },
            wali_id: {
                type: "hidden",
                value: wali?.id || "",
            },
            wali_name: {
                type: "input",
                required: false,
                value: wali?.name || "",
                options: {
                    name: "wali_name",
                    label: "Nama",
                    placeholder: "Masukkan Nama",
                    uppercase: true
                },
                col: 2
            },
            wali_education: {
                type: "select",
                selectOptions: EducationOptions,
                required: false,
                value: wali?.education || "",
                options: {
                    name: "wali_education",
                    label: "Pendidikan",
                    placeholder: "Pilih Pendidikan"
                },
                col: 2
            },
            wali_nik: {
                type: "input",
                required: false,
                value: wali?.nik || "",
                options: {
                    type: "number",
                    name: "wali_nik",
                    label: "NIK",
                    placeholder: "Masukkan NIK (16 Digit)",
                    exactLength: 16
                },
                col: 3
            },
            wali_gender: {
                type: "select",
                selectOptions: [
                    { value: "LAKI_LAKI", label: "LAKI-LAKI" },
                    { value: "PEREMPUAN", label: "PEREMPUAN" }
                ],
                required: false,
                value: wali?.gender || "",
                options: {
                    type: "text",
                    name: "wali_gender",
                    label: "Jenis Kelamin",
                    placeholder: "Pilih Jenis Kelamin"
                },
                col: 3
            },
            wali_phone_number: {
                type: "input",
                required: false,
                value: wali?.phone_number || "",
                options: {
                    type: "number",
                    name: "wali_phone_number",
                    label: "Nomor Telepon",
                    placeholder: "Masukkan Nomor Telepon"
                },
                col: 3
            },
            wali_email: {
                type: "input",
                required: false,
                value: wali?.email || "",
                options: {
                    type: "text",
                    name: "wali_email",
                    label: "Email",
                    placeholder: "Masukkan Email"
                },
                col: 3
            },
            wali_place_of_birth: {
                type: "input",
                required: false,
                value: wali?.place_of_birth || "",
                options: {
                    type: "text",
                    name: "wali_place_of_birth",
                    label: "Tempat Lahir",
                    placeholder: "Masukkan Tempat Lahir",
                    uppercase: true
                },
                col: 3
            },
            wali_date_of_birth: {
                type: "datepicker",
                required: false,
                value: wali?.date_of_birth || "",
                options: {
                    type: "text",
                    name: "wali_date_of_birth",
                    label: "Tanggal Lahir",
                    placeholder: "Masukkan Tanggal Lahir",
                },
                col: 3
            },
            wali_address: {
                type: "textarea",
                required: false,
                value: wali?.address || "",
                options: {
                    name: "wali_address",
                    label: "Alamat",
                    placeholder: "Masukkan Alamat",
                    rows: 2,
                    uppercase: true
                },
                col: 1
            },
            wali_province: {
                type: "select",
                selectOptions: [],
                required: false,
                value: wali?.province?.id || 0,
                options: {
                    name: "wali_province",
                    label: "Provinsi",
                    placeholder: "Pilih Provinsi"
                },
                col: 2
            },
            wali_city: {
                type: "select",
                selectOptions: [],
                required: false,
                value: wali?.city?.id || 0,
                options: {
                    name: "wali_city",
                    label: "Kabupaten / Kota",
                    placeholder: "Pilih Kabupaten / Kota"
                },
                col: 2
            },
            wali_district: {
                type: "select",
                selectOptions: [],
                required: false,
                value: wali?.district?.id || 0,
                options: {
                    name: "wali_district",
                    label: "Kecamatan",
                    placeholder: "Pilih Kecamatan"
                },
                col: 3
            },
            wali_village: {
                type: "select",
                selectOptions: [],
                required: false,
                value: wali?.village?.id || 0,
                options: {
                    name: "wali_village",
                    label: "Kelurahan",
                    placeholder: "Pilih Kelurahan"
                },
                col: 3
            },
            wali_postal_code: {
                type: "input",
                required: false,
                value: wali?.postal_code || "",
                options: {
                    type: "number",
                    name: "wali_postal_code",
                    label: "Kode POS",
                    placeholder: "Masukkan Kode POS",
                    exactLength: 5
                },
                col: 3
            },
            wali_job: {
                type: "select",
                required: false,
                selectOptions: OccupationsOptions,
                value: wali?.job || "",
                options: {
                    name: "wali_job",
                    label: "Pekerjaan",
                    placeholder: "Masukkan Pekerjaan"
                },
                col: 2
            },
            wali_income_per_month: {
                type: "select",
                required: false,
                selectOptions: IncomeRangeOptions,
                value: wali?.income_per_month || "",
                options: {
                    name: "wali_income_per_month",
                    label: "Penghasilan (Bulanan)",
                    placeholder: "Masukkan Penghasilan (Bulanan)"
                },
                col: 2
            }
        }
    }
};

export default CreateFormData;