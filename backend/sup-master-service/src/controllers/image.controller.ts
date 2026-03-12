import HttpError from '../utils/error-handler.utils'
import { UploadImageSchema, UploadImageMultipleSchema } from "../validations/image.schema";
import { uploadImage, uploadImageFromFormData } from "../services/image.service";

async function multiple(req: any, res: any, next: any) {
    try {
        const validate = UploadImageMultipleSchema.safeParse(req.body);
        const params = req.body;

        if (!validate.success) {
            return next(
                new HttpError("Validation error", 400, validate.error.issues)
            );
        }

        const results = await Promise.all(
            params.images.map(async (img: { type: string; image: string }) => {
                try {
                    const result = await uploadImage(img); // { url: "..." }
                    return {
                        type: img.type,
                        url: result.url,
                        filename: result?.filename ?? ""
                    };
                } catch (err: any) {
                    return {
                        type: img.type,
                        url: null,
                        filename: "",
                        error: err.message,
                    };
                }
            })
        );

        const hasError = results.some((item) => !item.url);

        res.json({
            success: true,
            message: "File uploaded multiple",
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
        const validate = UploadImageSchema.safeParse(req.body);
        const params = req.body

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await uploadImage(params);

        res.success(result)
    } catch (error) {
        next(error)
    }
};

async function singleForm(req: any, res: any, next: any) {
    {
        try {
            const file = req.file;
            const type = req.body.type;

            if (!file) {
                return next(new HttpError("File tidak ditemukan", 400));
            }

            const result = await uploadImageFromFormData(file, type);

            res.success(result);
        } catch (error) {
            next(error);
        }
    }
};

export default {
    multiple,
    single,
    singleForm
};