import reportService from "../services/report.service";

async function registrationPath(req: any, res: any, next: any) {
    try {
        const result = await reportService.summary.registration_path(req.query, req.user_data?.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
}

async function regionGender(req: any, res: any, next: any) {
    try {
        const result = await reportService.byRegionGender(
            req.query,
            {
                school_id: req.user_data.school_id,
            }
        );

        res.success(result);
    } catch (error) {
        next(error);
    }
}

const reportController = {
    summary: {
        registrationPath,
        regionGender
    },
};

export default reportController;