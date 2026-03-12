import HttpError from '../utils/error-handler.utils'
import exportService from '../services/export.service'
import { ExportSchema } from '../validations/export.schema';

async function reportRegistrationPath(req: any, res: any, next: any) {
    try {
        const workbook = await exportService.report.registrationPath(
            req.query,
            {
                user_id: req.user_data.user_id,
                school_id: req.user_data.school_id,
            }
        );

        const filename = `report-by-jalur-pendaftaran-${new Date()
            .toISOString()
            .split("T")[0]}.xlsx`;

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${filename}"`
        );
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        const buffer = await workbook.xlsx.writeBuffer();

        res.send(Buffer.from(buffer));
    } catch (error) {
        next(error)
    }
};

const exportController = {
    report: {
        registrationPath: reportRegistrationPath
    }
}

export default exportController;