import HttpError from "../utils/error-handler.utils";
import { UploadPdfSchema, UploadPdfMultipleSchema } from "../validations/image.schema";
import { uploadPdf, UploadPdfParams, uploadPdfFromFormData } from "../services/file.service";

async function multiple(req: any, res: any, next: any) {
    try {
        const validate = UploadPdfMultipleSchema.safeParse(req.body);
        const params = req.body;

        if (!validate.success) {
            return next(
                new HttpError("Validation error", 400, validate.error.issues)
            );
        }

        const results = await Promise.all(
            params.files.map(async (file: { type: string; file: string }) => {
                try {
                    const result = await uploadPdf(file as UploadPdfParams); // { url: "..." }
                    return {
                        type: file.type,
                        url: result.url,
                    };
                } catch (err: any) {
                    return {
                        type: file.type,
                        url: null,
                        error: err.message,
                    };
                }
            })
        );

        const hasError = results.some((item) => !item.url);

        res.json({
            success: true,
            message: "PDF files uploaded",
            data: {
                hasError,
                items: results,
            },
        });
    } catch (error) {
        next(error);
    }
}

async function single(req: any, res: any, next: any) {
    try {
        const validate = UploadPdfSchema.safeParse(req.body);
        const params = req.body;

        if (!validate.success) {
            return next(
                new HttpError("Validation error", 400, validate.error.issues)
            );
        }

        const result = await uploadPdf(params as UploadPdfParams);

        res.success(result);
    } catch (error) {
        next(error);
    }
}

async function singleForm(req: any, res: any, next: any) {
    try {
        const file = req.file;
        const type = req.body.type;

        if (!file || !type) {
            return next(new HttpError("File and type are required", 400));
        }

        const result = await uploadPdfFromFormData(file, type);

        res.success(result);
    } catch (error) {
        next(error);
    }
}

export default {
    multiple,
    single,
    singleForm
};