import path from "path";
import HttpError from "../utils/error-handler.utils";
import { Storage } from "@google-cloud/storage";

import sharp from "sharp";
import heicConvert from "heic-convert";

const bucketName = process.env.GC_BUCKET_NAME as string;
const projectId = process.env.GC_PROJECT_ID as string;

const storage = new Storage({
    projectId: projectId,
    keyFilename: path.join(
        __dirname,
        `../source/${process.env.GC_KEY_FILENAME}`
    ),
});

export interface UploadParams {
    image: string;
    type: string;
}

function _getImage(base64String: string) {
    let ext = "jpg";
    const matches = base64String.match(/^data:image\/([a-zA-Z0-9]+);base64,/);

    if (matches && matches.length > 1) {
        ext = matches[1];
    }

    const image64String = base64String.replace(
        /^data:image\/[a-zA-Z0-9]+;base64,/,
        ""
    );

    const buffer = Buffer.from(image64String, "base64");

    return {
        ext,
        buffer,
    };
}

async function _resizeImage(imageBuffer: Buffer): Promise<any> {
    try {
        const maxSize = parseInt(process.env.IMAGE_MAX_SIZE ?? "2097152", 10);
        const { default: imageType } = await import("image-type");
        const fileType = await imageType(imageBuffer);

        let processedImageBuffer: Buffer;

        if (fileType && fileType.ext === "heic") {
            const converted = await heicConvert({
                buffer: imageBuffer.buffer.slice(
                    imageBuffer.byteOffset,
                    imageBuffer.byteOffset + imageBuffer.byteLength
                ),
                format: "JPEG",
                quality: 1,
            });

            processedImageBuffer = Buffer.from(converted);
        } else {
            processedImageBuffer = imageBuffer;
        }

        if (processedImageBuffer.length > maxSize) {
            const resized = await sharp(processedImageBuffer)
                .resize({
                    width: Math.round((await sharp(processedImageBuffer).metadata()).width! * (2 / 3)),
                })
                .jpeg({ quality: 80 })
                .toBuffer();

            return resized.length < processedImageBuffer.length
                ? resized
                : processedImageBuffer;
        }

        return processedImageBuffer
    } catch (error: any) {
        return { code: 400, error: error.message };
    }
}

export async function uploadImage(params: UploadParams): Promise<any> {
    try {
        const { ext, buffer } = _getImage(params.image);
        const getBucket = `${process.env.GC_BUCKET_FOLDER}/${params.type}`;

        const imageResized = await _resizeImage(buffer)

        const filename = `${Date.now()}_${Math.random()
            .toString(36)
            .substring(2, 9)}.${ext}`;
        const destination = `${getBucket}/${filename}`;

        const file = storage.bucket(bucketName).file(destination);
        await file.save(imageResized, {
            contentType: `image/${ext}`,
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

export async function processImageFormWithLimit(imageBuffer: Buffer): Promise<Buffer> {
    try {
        const MAX_UPLOAD_SIZE = 5 * 1024 * 1024; // 5MB

        if (imageBuffer.length > MAX_UPLOAD_SIZE) {
            throw new HttpError("Ukuran gambar melebihi 5MB", 400);
        }

        const { default: imageType } = await import("image-type");
        const fileType = await imageType(imageBuffer);

        let processedBuffer: Buffer = imageBuffer;

        if (fileType?.ext === "heic") {
            if (!heicConvert) {
                throw new HttpError("HEIC converter tidak tersedia", 500);
            }

            const converted = await heicConvert({
                buffer: imageBuffer.buffer.slice(
                    imageBuffer.byteOffset,
                    imageBuffer.byteOffset + imageBuffer.byteLength
                ),
                format: "JPEG",
                quality: 1,
            });

            if (!converted || !(converted instanceof Uint8Array)) {
                throw new HttpError("Gagal mengkonversi HEIC", 400);
            }

            processedBuffer = Buffer.from(converted);
        }

        const metadata = await sharp(processedBuffer).metadata();
        if (!metadata.width) {
            throw new HttpError("Metadata gambar tidak valid", 400);
        }

        const resized = await sharp(processedBuffer)
            .resize({ width: Math.round(metadata.width * 0.7) })
            .jpeg({ quality: 75 })
            .toBuffer();

        return resized.length <= processedBuffer.length
            ? resized
            : processedBuffer;
    } catch (error: any) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(error.message, 500);
    }
}

export async function uploadImageFromFormData(
    file: Express.Multer.File,
    type: string
): Promise<{ url: string, filename: string }> {
    try {
        if (!file || !file.buffer) {
            throw new HttpError("File tidak ditemukan", 400);
        }

        if (!file.mimetype.startsWith("image/")) {
            throw new HttpError("File bukan gambar", 400);
        }

        const ext = file.mimetype.split("/")[1];
        const getBucket = `${process.env.GC_BUCKET_FOLDER}/${type}`;

        const processedBuffer = await processImageFormWithLimit(file.buffer);

        const filename = `${Date.now()}_${Math.random()
            .toString(36)
            .substring(2, 9)}.${ext}`;

        const destination = `${getBucket}/${filename}`;

        const storageFile = storage.bucket(bucketName).file(destination);
        await storageFile.save(processedBuffer, {
            contentType: file.mimetype,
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