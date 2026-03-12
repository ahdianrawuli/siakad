const religions = {
    ISLAM: 'ISLAM',
    PROTESTAN: 'PROTESTAN',
    KATOLIK: 'KATOLIK',
    HINDU: 'HINDU',
    BUDDHA: 'BUDDHA',
    KONGHUCU: 'KONGHUCU'
}

const maritalStatus = {
    BELUM_MENIKAH: 'BELUM_MENIKAH',
    MENIKAH: 'MENIKAH',
    CERAI_HIDUP: 'CERAI_HIDUP',
    CERAI_MATI: 'CERAI_MATI'
}

const parentRelationship = {
    FATHER: "Ayah",
    MOTHER: "Ibu",
}

const relationship = {
    FATHER: "Ayah",
    MOTHER: "Ibu",
    SIBLING: "Saudara Kandung",
    UNCLE: "Paman",
    AUNT: "Tante",
    GRANDFATHER: "Kakek",
    GRANDMOTHER: "Nenek",
    OTHER: "Lain-lain",
}

const education = {
    SD: "SD",
    SMP: "SMP / Sederajat",
    SMA: "SMA / Sederajat",
    D1: "D1 (Diploma I)",
    D2: "D2 (Diploma II)",
    D3: "D3 (Diploma III)",
    D4: "D4 (Diploma IV)",
    S1: "S1 (Sarjana)",
    S2: "S2 (Master)",
    S3: "S3 (Doktor)",
    TIDAK_SEKOLAH: "Tidak Sekolah"
}

const registration = {
    REGISTER: 'Register',
    WAITING_PAYMENT: 'Menunggu Pembayaran',
    WAITING_PAYMENT_VALIDATION: 'Menunggu Validasi Pembayaran',
    STUDENT_VALIDATION: 'Validasi Santri',
    SUCCESS: 'Sukses',
    CANCELLED: 'Batal',
}

const paymentStatus = {
    WAITING_PAYMENT: 'Menunggu Pembayaran',
    WAITING_VALIDATION: 'Menunggu Validasi',
    VALIDATION_FAILED: 'Gagal Validasi',
    PAID: 'Sudah di Bayar',
    CANCELLED: 'Batal',
    // EXPIRED: 'Kedaluwarsa',
}

const staffStatus = {
    ACTIVE: 'ACTIVE',
    RETIRED: 'RETIRED',
    RESIGNED: 'RESIGNED',
    INACTIVE: 'INACTIVE'
}

const gender = {
    LAKI_LAKI: 'LAKI LAKI',
    PEREMPUAN: 'PEREMPUAN'
}

const smpGrade = {
    7: 7,
    8: 8,
    9: 9,
}

const smaGrade = {
    10: 10,
    11: 11,
    12: 12,
}

const classGrade = {
    SMP: smpGrade,
    SMA: smaGrade,
}

const programStudy = {
    IPA: "IPA",
    IPS: "IPS",
}

const classStatus = {
    true: "Active",
    false: "InActive"
}

const booleanStatus = {
    true: "YES",
    false: "NO"
}

const numberStatuses = {
    1: 'ACTIVE',
    0: 'NOT ACTIVE'
}

const stringStatuses = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE'
}
const entities = {
    STAFF: 'Staff',
    GURU: 'Guru'
}

const academicYear = {
    "2025/2026": "2025/2026",
    "2026/2027": "2026/2027"
}

const violationsCategory = {
    RINGAN: "RINGAN",
    SEDANG: "SEDANG",
    BERAT: "BERAT"
}

const PARStatuses = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED'
}

const SRegSources = {
    INSTAGRAM: 'INSTAGRAM',
    FACEBOOK: 'FACEBOOK',
    YOUTUBE: 'YOUTUBE',
    TIKTOK: 'TIKTOK',
    WEBSITE: 'WEBSITE',
    WHATSAPP: 'WHATSAPP',
    BROSUR: 'BROSUR',
    BALIHO_SPANDUK: 'BALIHO SPANDUK',
    ALUMNI: 'ALUMNI',
    KELUARGA_SANTRI: 'KELUARGA SANTRI',
    LAINNYA: 'LAINNYA'
}

const Occupations = {
    GURU: 'GURU',
    DOKTER: 'DOKTER',
    PETANI: 'PETANI',
    NELAYAN: 'NELAYAN',
    PETERNAK: 'PETERNAK',
    PNS: 'PNS',
    PEGAWAI_SWASTA: 'PEGAWAI SWASTA',
    PEDAGANG: 'PEDAGANG',
    BURUH_PABRIK: 'BURUH PABRIK',
    TNI: 'TNI',
    POLRI: 'POLRI',
    PARUH_WAKTU: 'PARUH WAKTU',
    IBU_RUMAH_TANGGA: 'IBU RUMAH TANGGA',
    LAINNYA: 'LAINNYA',
    ALMARHUM: 'ALMARHUM / ALMARHUMAH'
}

const ParentIncomeRanges = {
    BELOW_500K: '< Rp 500.000',
    BETWEEN_500K_1M: 'Rp 500.000 – Rp 1.000.000',
    BETWEEN_1M_2M: 'Rp 1.000.001 – Rp 2.000.000',
    BETWEEN_2M_3M: 'Rp 2.000.001 – Rp 3.000.000',
    BETWEEN_3M_5M: 'Rp 3.000.001 – Rp 5.000.000',
    ABOVE_5M: '> Rp 5.000.000',
}

const levelAchievements = {
    SCHOOL: 'SEKOLAH',
    DISTRICT: 'KABUPATEN/KOTA',
    PROVINCE: 'PROVINSI',
    NATIONAL: 'NASIONAL',
    INTERNATIONAL: 'INTERNASIONAL'
}

const categoryAchievements = {
    ACADEMIC: 'AKADEMIK',
    NON_ACADEMIC: 'NON AKADEMIK',
    OTHERS: 'LAINNYA'
}

const monthOptions = {
    JANUARY: 'Januari',
    FEBRUARY: 'Februari',
    MARCH: 'Maret',
    APRIL: 'April',
    MAY: 'Mei',
    JUNE: 'Juni',
    JULY: 'Juli',
    AUGUST: 'Agustus',
    SEPTEMBER: 'September',
    OCTOBER: 'Oktober',
    NOVEMBER: 'November',
    DECEMBER: 'Desember',
};

const ppdbStatus = {
    DRAFT: 'DRAF',
    ACTIVE: 'AKTIF',
    ENDED: 'BERAKHIR',
    CLOSED: 'DITUTUP',
    CANCELLED: 'DIBATALKAN',
}

const subjectCategory = {
    MANDATORY: 'WAJIB',
    INTEREST: 'PEMINATAN',
    OTHERS: 'LAINNYA'
}

const conselingStatus = {
    REQUESTED: 'PENDING',
    REJECTED: 'REJECTED',
    SCHEDULED: 'SCHEDULED',
    CLOSED: 'CLOSED'
}

const conselingCategory = {
    AKADEMIK: 'AKADEMIK',
    PERILAKU: 'PERILAKU',
    SOSIAL: 'SOSIAL',
    MENTAL: 'MENTAL',
    KARIR: 'KARIR',
    LAINNYA: 'LAINNYA'
}

const enums = {
    religions,
    maritalStatus,
    parent: {
        relationship: parentRelationship,
        incomeRanges: ParentIncomeRanges,
        occupations: Occupations
    },
    status: {
        registration,
        payment: paymentStatus,
        staff: staffStatus,
    },
    education,
    relationship,
    gender,
    numberStatuses,
    stringStatuses,
    class: {
        grade: classGrade,
        programStudy,
        status: classStatus
    },
    user: {
        entities
    },
    academicYear,
    violationsCategory,
    booleanStatus,
    PARStatuses,
    SRegSources,
    achievement: {
        level: levelAchievements,
        category: categoryAchievements
    },
    monthOptions,
    ppdb: {
        status: ppdbStatus
    },
    subject: {
        category: subjectCategory
    },
    conseling: {
        status: conselingStatus,
        category: conselingCategory
    }
}

export default enums;