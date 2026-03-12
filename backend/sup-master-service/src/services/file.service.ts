import path from "path";
import HttpError from "../utils/error-handler.utils";
import { Storage } from "@google-cloud/storage";

const bucketName = process.env.GC_BUCKET_NAME as string;
const projectId = process.env.GC_PROJECT_ID as string;

const storage = new Storage({
    projectId: projectId,
    keyFilename: path.join(
        __dirname,
        `../source/${process.env.GC_KEY_FILENAME}`
    ),
});

export interface UploadPdfParams {
    file: string;
    type: string;
}

function _getPdf(base64String: string) {
    const matches = base64String.match(/^data:application\/pdf;base64,/);

    if (!matches) {
        throw new HttpError("Invalid PDF base64 format", 400);
    }

    const pdf64String = base64String.replace(
        /^data:application\/pdf;base64,/,
        ""
    );

    const buffer = Buffer.from(pdf64String, "base64");

    return {
        ext: "pdf",
        buffer,
    };
}


export async function uploadPdf(params: UploadPdfParams): Promise<any> {
    try {
        const { ext, buffer } = _getPdf(params.file);
        const getBucket = `${process.env.GC_BUCKET_FOLDER}/${params.type}`;

        const filename = `${Date.now()}_${Math.random()
            .toString(36)
            .substring(2, 9)}.${ext}`;
        const destination = `${getBucket}/${filename}`;

        const file = storage.bucket(bucketName).file(destination);
        await file.save(buffer, {
            contentType: "application/pdf",
            resumable: false,
        });

        return {
            url: `${process.env.GC_URL}/${bucketName}/${destination}`,
            filename: filename
        };
    } catch (error: any) {
        if (error?.response?.status === 404) {
            throw new HttpError(JSON.parse(error.response.data).error.message, 404);
        } else if (error.code === "ENOTFOUND") {
            throw new HttpError(`getaddrinfo ENOTFOUND www.googleapis.com`, 404);
        } else if (error.code === "ENOENT") {
            throw new HttpError(`No such file or directory`, 404);
        }

        throw new HttpError(error.message, 500);
    }
}

export async function uploadPdfFromFormData(
    file: Express.Multer.File,
    type: string
): Promise<{ url: string, filename: string }> {
    try {
        if (!file || !file.buffer) {
            throw new HttpError("File tidak ditemukan", 400);
        }

        if (file.mimetype !== "application/pdf") {
            throw new HttpError("File bukan PDF", 400);
        }

        const MAX_SIZE = 5 * 1024 * 1024; // 5MB
        if (file.size > MAX_SIZE) {
            throw new HttpError("Ukuran PDF tidak boleh lebih dari 5MB", 400);
        }

        const getBucket = `${process.env.GC_BUCKET_FOLDER}/${type}`;

        const filename = `${Date.now()}_${Math.random()
            .toString(36)
            .substring(2, 9)}.pdf`;

        const destination = `${getBucket}/${filename}`;

        const storageFile = storage.bucket(bucketName).file(destination);
        await storageFile.save(file.buffer, {
            contentType: "application/pdf",
            resumable: false,
        });

        return {
            url: `${process.env.GC_URL}/${bucketName}/${destination}`,
            filename: filename
        };
    } catch (error: any) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(error.message, 500);
    }
}