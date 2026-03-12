import HttpError from '../utils/error-handler.utils'

import importService from '../services/import.service';

async function dataRegistration(req: any, res: any, next: any) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'File Excel wajib diupload'
            });
        }

        const result = await importService.DataRegistration(
            req.file.buffer
        );
        res.status(200).json(null);
    } catch (error) {
        next(error)
    }
}

async function entranceExam(req: any, res: any, next: any) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'File Excel wajib diupload'
            });
        }

        const workbook = await importService.EntranceExam(req.file.buffer);

        const filename = `Hasil Kelulusan.xlsx`;

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${filename}"`
        );
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        // ✅ tulis ke buffer dulu agar aman & file lengkap
        const buffer = await workbook.xlsx.writeBuffer();
        res.send(Buffer.from(buffer));
    } catch (error) {
        next(error)
    }
}

export default {
    dataRegistration,
    entranceExam
}