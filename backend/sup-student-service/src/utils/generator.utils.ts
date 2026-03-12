import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import FormData from 'form-data'

export type ExamCardPayload = {
    academic_year: string;
    registration_number: string;
    student_name: string;
    nisn: string;
    birth_place: string;
    birth_date: string;
    gender: string;
    // phone: string;
    photo: string;
    school_level: string;
    registration_path: string;
    exam_date: string;
    exam_time: string;
    exam_location: string;
    foundation_name: string;
    foundation_email: string;
    foundation_phone: string;
    school_address: string;
    school_phone: string;
}

export async function generatePdfFormData(
    data: ExamCardPayload,
    fileType: string = "exam-card"
): Promise<FormData> {
    const templatePath = path.join(__dirname, "../utils/templates/exam-card.html");
    let template = fs.readFileSync(templatePath, "utf-8");

    for (const [key, value] of Object.entries(data)) {
        template = template.replace(
            new RegExp(`{{${key}}}`, "g"),
            value ?? "-"
        );
    }

    const browser = await puppeteer.launch({
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage",
        ],
    });

    const page = await browser.newPage();
    await page.setContent(template, { waitUntil: "networkidle0" });

    const pdfUint8 = await page.pdf({
        format: "A4",
        printBackground: true,
    });
    
    const pdfBuffer = Buffer.from(pdfUint8);

    await browser.close();

    const formData = new FormData();
    formData.append("type", fileType);
    formData.append("file", pdfBuffer, {
        filename: `${data.registration_number}.pdf`,
        contentType: "application/pdf",
    });

    return formData;
}

export async function generatePDF(data: ExamCardPayload, output_type: 'base64' | 'file' = 'base64'): Promise<string> {
    // load template html
    const templatePath = path.join(__dirname, "../utils/templates/exam-card.html");
    let template = fs.readFileSync(templatePath, "utf-8");

    // replace placeholder
    for (const [key, value] of Object.entries(data)) {
        template = template.replace(new RegExp(`{{${key}}}`, "g"), value);
    }

    // pakai puppeteer

    const browser = await puppeteer.launch({
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage' // Ini juga sangat direkomendasikan
        ]
    });

    const page = await browser.newPage();

    await page.setContent(template, { waitUntil: "networkidle0" });

    const pdfBuffer = Buffer.from(
        await page.pdf({ format: "A4", printBackground: true })
    );

    await browser.close();
    if (output_type === "base64") {
        const base64 = pdfBuffer.toString("base64")
        const base64Pdf = `data:application/pdf;base64,${base64}`

        return base64Pdf
        // fs.writeFileSync(`./storage/exam-card/${data.registration_number}.txt`, base64);
    } else if (output_type === "file") {
        putFile(pdfBuffer, `${data.registration_number}.pdf`)
        // fs.writeFileSync(`./storage/exam-card/${data.registration_number}.pdf`, pdfBuffer);
    }

    return 'ok'
}

function putFile(data: any, filename: string) {
    const examCardDir = path.join(__dirname, "/storage/exam-card/");
    const examCardPath = path.join(examCardDir, filename);

    // Pastikan folder ada
    if (!fs.existsSync(examCardDir)) {
        fs.mkdirSync(examCardDir, { recursive: true });
        console.log("Created folder:", examCardDir);
    }

    // Pastikan file ada
    if (!fs.existsSync(examCardPath)) {
        fs.writeFileSync(examCardPath, data);
        console.log("Created file:", examCardPath);
    }
}
