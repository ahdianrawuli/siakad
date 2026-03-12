/**
 * Fungsi untuk membuat form data dinamis
 * @param {Object} initialValues - object dengan value awal per field
 */

/**
 * Bentuk Default untuk Form Data
 * 
 * format: {
 *      view: 'default | wizard' | 'tabs' // Untuk merubah tampilan form default atau wizard
 *      steps: [ // Hanya dibutuhkan jika format->view "wizard" dan "tabs"
 *          { // Wizard Stepper 1
 *              label: 'Personal', // untuk label di Stepper / Tabs
 *              title: 'Personal Information', // Untuk Title Wizard Step Information
 *              subtitle: 'Enter your Personal Information, // Untuk Sub Title Wizard step Information
 *              icon: 'icon-name', // Untuk Icon di Tabs Trigger (hanya dibutuhkan jika format -> view : 'tabs'). Diambil dari Iconify : https://icon-sets.iconify.design/
 *              keys: [ // Lists key yang di ambil dari format->items yang akan di tampilkan di dalam wizard per stepper atau tabs content per trigger
 *                  'user_code',
 *                  'user_name',
 *                  'email',
 *                  'handphone',
 *                  'tanggal_lahir'
 *              ]
 *          }
 *      ]
 * },
 * items: { // Lists items form yang akan ditampilkan
 *       year: {
 *          type: "input", // Type tetap "input"
 *          value: initialValues?.year || "2025", // Value bawaan dan value yang diambil dari data atau API atau untuk default Value untuk kebutuh EDIT
 *          options: {
 *              type: "hidden", // Untuk type "hidden"
 *              name: "year", // Hanya butuh nama untuk input name
 *          }
 *      },
 *      genders: {
 *          type: "radio", // Type tetap "radio"
 *          required: true,
 *          value: "",
 *          options: {
 *              name: "gender",
 *              label: "Jenis Kelamin",
 *              items: [
 *                  { value: "male", label: "Laki-laki" },
 *                  { value: "female", label: "Perempuan" },
 *              ],
 *          }
 *      },
 *      hobbies: {
 *          type: "checkbox", // Type tetap "checkbox"
 *          required: true,
 *          value: "",
 *          options: {
 *              name: "hobbies",
 *              label: "Hobbies",
 *              items: [
 *                  { value: "reading", label: "Membaca" },
 *                  { value: "coding", label: "Ngoding" },
 *              ],
 *          }
 *      },
 *      user_code: { // id form
 *          type: "input", // type dari form [input || select || datepicker || selectarea]
 *          required: true, // Validasi wajib atau tidak [true || false]
 *          value: initialValues?.user_code || "", // Value bawaan dan value yang diambil dari data atau API untuk kebutuh EDIT
 *          options: { // Options untuk form
 *              type: "text", // Type dari input [text || email || number]
 *              name: "user_code", // ID yang akan digunakan dalam form
 *              label: "Customer Code", // Label diatas form jika menggunakan tampilan membutuhkan label. Bisa di hapus jika tidak dibutuhkan
 *              placeholder: "Masukkan Customer Code" // Placeholder didalam form jika menggunakan tampilan membutuhkan placeholder. Bisa di hapus jika tidak dibutuhkan
 *          },
 *          col: 2 // Menentukan jumlah kolom setiap baris [ 1 || 2 || 3 || 4 || 6]
 *      },
 *      tanggal_lahir: {
 *          type: "datepicker", // Untuk input Date Picker Only
 *          required: true, // Validasi wajib atau tidak [true || false]
 *          value: initialValues?.tanggal_lahir || "", // Value bawaan dan value yang diambil dari data atau API untuk kebutuh EDIT
 *          options: { // Options untuk form Date Picker
 *              type: "text", // Type dari input [text]
 *              name: "tanggal_lahir", // ID yang akan digunakan dalam form
 *              label: "Tanggal Lahir", // Label diatas form jika menggunakan tampilan membutuhkan label. Bisa di hapus jika tidak dibutuhkan
 *              placeholder: "Masukkan Tanggal Lahir" // Placeholder didalam form jika menggunakan tampilan membutuhkan placeholder. Bisa di hapus jika tidak dibutuhkan
 *          },
 *          col: 2
 *      },
 *      provinsi: {
 *          type: "select",
 *          selectOptions: [], // Pilihan dropdown select options jika dibutuhkan dari API maka array kosong
 *          selectOptions: [ // Pilihan dropdown select options jika statis
 *              { label: 'Sekolah', value: '1' },
 *              { label: 'Lembaga', value: '2' },
 *              { label: 'Perusahaan', value: '3' }
 *          ],
 *          required: true, // Validasi wajib atau tidak [true || false]
 *          value: initialValues?.Provinsi?.id || 0, // Value bawaan dan value yang diambil dari data atau API untuk kebutuh EDIT
 *          options: { // Options untuk form Select
 *              name: "provinsi", // ID yang akan digunakan dalam form
 *              label: "Provinsi", // Label diatas form jika menggunakan tampilan membutuhkan label. Bisa di hapus jika tidak dibutuhkan
 *              placeholder: "Pilih Provinsi" // Placeholder didalam form jika menggunakan tampilan membutuhkan placeholder. Bisa di hapus jika tidak dibutuhkan
 *          },
 *          col: 2
 *      },
 * }
 */
const CreateFormData = (initialValues = {}) => ({
    format: {
        view: 'default', // Cth: 'default', 'wizard, 'tabs'
        steps: [ // Jika View 'default' maka key ini tidak di perlukan
            {
                label: 'Personal',
                title: 'Personal Information',
                subtitle: 'Enter your personal Information',
                icon: 'hugeicons:student-card',
                keys: [
                    'user_code',
                    'user_name',
                    'email',
                    'handphone',
                    'tanggal_lahir'
                ]
            },
            {
                label: 'Address',
                title: 'Address Information',
                subtitle: 'Enter your address information',
                keys: [
                    // 'provinsi',
                    // 'kabupaten',
                    // 'kecamatan',
                    'postal_code'
                ]
            },
            {
                label: 'Saldo',
                title: 'Saldo Information',
                subtitle: 'Enter your saldo information',
                icon: 'ic:outline-account-balance-wallet',
                keys: [
                    'wallet',
                    'balance',
                ]
            }
        ]
    },
    items: {
        year: {
            type: "input",
            value: initialValues?.year || "2025",
            options: {
                type: "hidden",
                name: "year",
            }
        },
        user_code: {
            type: "input",
            required: true,
            value: initialValues?.user_code || "",
            options: {
                type: "text",
                name: "user_code",
                label: "Customer Code",
                placeholder: "Masukkan Customer Code"
            },
            col: 2
        },
        user_name: {
            type: "input",
            required: true,
            value: initialValues?.name || "",
            options: {
                type: "text",
                name: "user_name",
                label: "Customer Name",
                placeholder: "Masukkan Customer Name"
            },
            col: 2
        },
        email: {
            type: "input",
            required: true,
            value: initialValues?.email || "",
            options: {
                type: "text",
                name: "email",
                label: "Email",
                placeholder: "Masukkan Email"
            },
            col: 2
        },
        handphone: {
            type: "input",
            required: true,
            value: initialValues?.handphone || "",
            options: {
                type: "number",
                name: "handphone",
                label: "Handphone",
                placeholder: "Masukkan Handphone"
            },
            col: 2
        },
        tanggal_lahir: {
            type: "datepicker",
            required: true,
            value: initialValues?.tanggal_lahir || "",
            options: {
                type: "text",
                name: "tanggal_lahir",
                label: "Tanggal Lahir",
                placeholder: "Masukkan Tanggal Lahir"
            },
            col: 2
        },
        provinsi: {
            type: "select",
            selectOptions: [],
            required: true,
            value: initialValues?.Provinsi?.id || 0,
            options: {
                name: "provinsi",
                label: "Provinsi",
                placeholder: "Pilih Provinsi"
            },
            col: 2
        },
        kabupaten: {
            type: "select",
            selectOptions: [],
            required: true,
            value: initialValues?.Kabupaten?.id || 0,
            options: {
                name: "kabupaten",
                label: "Kabupaten",
                placeholder: "Pilih Kabupaten"
            },
            col: 2
        },
        kecamatan: {
            type: "select",
            selectOptions: [],
            required: true,
            value: initialValues?.Kecamatan?.id || 0,
            options: {
                name: "kecamatan",
                label: "Kecamatan",
                placeholder: "Pilih Kecamatan"
            },
            col: 2
        },
        postal_code: {
            type: "input",
            required: false,
            value: "",
            options: {
                type: "number",
                name: "postal_code",
                label: "Kodepos",
                placeholder: "Masukkan Kodepos"
            },
            col: 2
        },
        wallet: {
            type: "input",
            required: false,
            value: initialValues?.wallet || "",
            options: {
                type: "number",
                name: "wallet",
                label: "Wallet",
                placeholder: "Masukkan Wallet"
            },
            col: 2
        },
        balance: {
            type: "input",
            required: false,
            value: initialValues?.balance || "",
            options: {
                type: "number",
                name: "balance",
                label: "Balance",
                placeholder: "Masukkan Balance"
            },
            col: 2
        },

    }
});

export default CreateFormData;