import multer from 'multer';

// Helper: check extension safely
const isXlsxExtension = (filename: string): boolean => {
    return filename.toLowerCase().endsWith('.xlsx');
};

export const uploadExcel = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
    fileFilter: (_req, file, cb) => {
        /**
         * NOTE:
         * - Jangan validasi mimetype secara ketat
         * - WPS / LibreOffice / OS tertentu sering mengirim text/plain
         * - Validasi utama: extension .xlsx
         */

        if (!isXlsxExtension(file.originalname)) {
            return cb(new Error('File harus berformat .xlsx'));
        }

        cb(null, true);
    },
});