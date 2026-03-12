import {
    StudentRegisterExamStatus
} from "../generated/client"

import {
    normalizeSchoolName,
    generateRegistrationNumber
} from "../utils/general.utils"

import {
    findRegistrationPath,
    getCellTextRegPath,
    safeFormatDateYMD,
    findRegionIdByName,
    excelSerialDateToYMD,
    normalizeReligion,
    normalizeIncome,
    normalizeOccupation,
    normalizeEducation,
    nameToEmail
} from "../utils/registration.utils"

import {
    createStudentEntranceExam
} from "../models/student-entrance-exam.model"

import { findStudent } from "../models/student.model"
import { updateStudentRegistrationModel } from "../models/student_registration.model"
import studentService from "./student.service"
import apiClient from "../utils/api-client.utils"
import { getNumberFromCell } from "../utils/excel-helper.utils"

import ExcelJS from "exceljs";

async function DataRegistration(buffer: Buffer | Uint8Array): Promise<any> {
    const workbook = new ExcelJS.Workbook();
    // Force data to Uint8Array to avoid Node Buffer generic typing conflict
    const data: Uint8Array =
        buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);

    // ExcelJS type definitions are incompatible with Node Buffer generics.
    // Call through `any` at the library boundary (runtime-safe).
    const xlsx = workbook.xlsx as any;
    await xlsx.load(data);

    const worksheet = workbook.worksheets[0];
    if (!worksheet) {
        throw new Error('Worksheet tidak ditemukan');
    }

    const headerRow = worksheet.getRow(1);

    if (!headerRow || headerRow.cellCount === 0) {
        throw new Error('Header Excel kosong atau tidak ditemukan');
    }

    const headers: Record<string, number> = {};

    headerRow.eachCell({ includeEmpty: false }, (cell, col) => {
        const header = cell.text?.trim();
        if (header) {
            headers[header] = col;
        }
    });

    const students: any[] = [];

    const schoolsResponse = await apiClient({
        method: 'GET',
        url: `${process.env.SCHOOL_SERVICE_HOST}/school/foundation/${process.env.FOUNDATION_ID}`,
    })
    const schools = schoolsResponse?.success ? schoolsResponse?.data?.item : {}

    const registrationPathResponse = await apiClient({
        method: 'GET',
        url: `${process.env.SCHOOL_SERVICE_HOST}/school-registration-path/all`
    })

    const provinceResponse = await apiClient({
        method: 'GET',
        url: `${process.env.MASTER_SERVICE_HOST}/province`,
        params: {
            limit: 100
        }
    })
    const provinces = provinceResponse?.success ? provinceResponse?.data?.item : {}

    const cityResponse = await apiClient({
        method: 'GET',
        url: `${process.env.MASTER_SERVICE_HOST}/city`,
        params: {
            limit: 600
        }
    })
    const cities = cityResponse?.success ? cityResponse?.data?.item : {}

    const districtResponse = await apiClient({
        method: 'GET',
        url: `${process.env.MASTER_SERVICE_HOST}/district`,
        params: {
            limit: 7300
        }
    })
    const districts = districtResponse?.success ? districtResponse?.data?.item : {}

    const villageResponse = await apiClient({
        method: 'GET',
        url: `${process.env.MASTER_SERVICE_HOST}/village`,
        params: {
            limit: 84000
        }
    })
    const villages = villageResponse?.success ? villageResponse?.data?.item : {}

    // console.log('Villages : ', JSON.stringify(villages))
    const registrationPaths = registrationPathResponse?.success ? registrationPathResponse?.data : null
    // console.log('REGISTRATION PATH : ', registrationPaths)

    const ppdbInfoMap: Record<string, any> = {};

    const rows = worksheet.getRows(2, worksheet.rowCount - 1) || [];
    for (const row of rows) {
        try {
            console.log('----------- ** [START IMPORT DATA REGISTRATION STUDENTS] ** -----------')
            if (!row) continue;

            const schoolNameRaw = row.getCell(4)?.text?.trim();
            if (!schoolNameRaw) continue;

            const schoolName = normalizeSchoolName(schoolNameRaw);

            const school = schools.find(
                (s: { school_name: string }) =>
                    s.school_name
                        .toLowerCase()
                        .trim()
                        .includes(schoolName.toLowerCase().trim())
            );

            const ppdbInfo = await apiClient({
                method: 'GET',
                url: `${process.env.SCHOOL_SERVICE_HOST}/ppdb/school/${school?.id}`,
            });

            if (!ppdbInfoMap[school?.id] && ppdbInfo?.success) {
                ppdbInfoMap[school?.id] = ppdbInfo?.data
            }

            const colRegPath = getCellTextRegPath(row, 5)?.toLowerCase() ?? getCellTextRegPath(row, 6)?.toLowerCase() ?? getCellTextRegPath(row, 7)?.toLowerCase();
            const regPath = registrationPaths
                ? findRegistrationPath(registrationPaths, school?.id, colRegPath ?? '')
                : null;


            const studentName = row.getCell(9)?.text?.trim().toUpperCase() ?? '';
            const studentNISN = row.getCell(26)?.text?.trim() ?? '';

            const dataStudent = {
                school_id: school?.id,
                entry_year: ppdbInfoMap[school?.id]?.academic_year,
                ppdb_id: ppdbInfoMap[school?.id]?.id,
                religion: normalizeReligion("ISLAM"),
                registration_path: regPath?.id ?? "",
                test_location: row.getCell(8)?.text?.trim() ?? "Offline (Di Pondok Pesantren Parabek)",
                name: studentName,
                gender: row.getCell(10)?.text?.trim().toUpperCase() === 'PEREMPUAN' ? 'PEREMPUAN' : 'LAKI_LAKI' as 'PEREMPUAN' | 'LAKI_LAKI',
                place_of_birth: row.getCell(11)?.text?.trim().toUpperCase(),
                date_of_birth: excelSerialDateToYMD(row.getCell(12)?.value) ?? '',
                address: row.getCell(13)?.text?.trim().toUpperCase(),
                province: findRegionIdByName(provinces, row.getCell(14)?.text?.trim().toUpperCase()) ?? '',
                city: findRegionIdByName(cities, row.getCell(15)?.text?.trim().toUpperCase()) ?? '',
                district: findRegionIdByName(districts, row.getCell(16)?.text?.trim().toUpperCase()) ?? '',
                village: findRegionIdByName(villages, row.getCell(17)?.text?.trim().toUpperCase()) ?? '',
                postal_code: row.getCell(18)?.text?.trim().toUpperCase(),
                birth_order: Number(row.getCell(19)?.text?.trim().toUpperCase()) || 0,
                number_of_siblings: Number(row.getCell(20)?.text?.trim().toUpperCase()) || 0,
                siblings_student: row.getCell(21)?.text?.trim().toUpperCase() === 'ADA' ? [{ name: row.getCell(22)?.text?.trim().toUpperCase(), level: row.getCell(20)?.text?.trim().toUpperCase() }] : [],
                school_origin: row.getCell(24)?.text?.trim().toUpperCase(),
                phone_number: row.getCell(48)?.text?.trim(),
                school_origin_npsn: row.getCell(25)?.text?.trim(),
                nisn: studentNISN,
                photo: null,
                no_kk: row.getCell(27)?.text?.trim(),
                nik: row.getCell(28)?.text?.trim(),
                guardian_info: [
                    {
                        name: row.getCell(29)?.text?.trim().toUpperCase(),
                        education: normalizeEducation(row.getCell(30)?.text?.trim().toUpperCase()),
                        nik: row.getCell(31)?.text?.trim().toUpperCase(),
                        gender: row.getCell(32)?.text?.trim().toUpperCase() === 'PEREMPUAN' ? 'PEREMPUAN' : 'LAKI_LAKI' as 'PEREMPUAN' | 'LAKI_LAKI',
                        phone_number: row.getCell(33)?.text?.trim().toUpperCase(),
                        email: nameToEmail(row.getCell(29)?.text?.trim()),
                        place_of_birth: row.getCell(34)?.text?.trim().toUpperCase(),
                        date_of_birth: excelSerialDateToYMD(row.getCell(35)?.value) ?? '',
                        address: row.getCell(36)?.text?.trim().toUpperCase(),
                        province: findRegionIdByName(provinces, row.getCell(37)?.text?.trim().toUpperCase()) ?? '',
                        city: findRegionIdByName(cities, row.getCell(38)?.text?.trim().toUpperCase()) ?? '',
                        district: findRegionIdByName(districts, row.getCell(39)?.text?.trim().toUpperCase()) ?? '',
                        village: findRegionIdByName(villages, row.getCell(40)?.text?.trim().toUpperCase()) ?? '',
                        postal_code: row.getCell(41)?.text?.trim().toUpperCase(),
                        job: normalizeOccupation(row.getCell(42)?.text?.trim().toUpperCase()),
                        income_per_month: normalizeIncome(row.getCell(43)?.text?.trim().toUpperCase()),
                        relationship: 'FATHER' as 'FATHER' | 'MOTHER',
                        is_guardian: true,
                        phone_number_sec: "",
                    },
                    {
                        name: row.getCell(44)?.text?.trim().toUpperCase(),
                        education: normalizeEducation(row.getCell(45)?.text?.trim().toUpperCase()),
                        nik: row.getCell(46)?.text?.trim().toUpperCase(),
                        gender: row.getCell(47)?.text?.trim().toUpperCase() === 'PEREMPUAN' ? 'PEREMPUAN' : 'LAKI_LAKI' as 'PEREMPUAN' | 'LAKI_LAKI',
                        phone_number: row.getCell(48)?.text?.trim().toUpperCase(),
                        email: "",
                        place_of_birth: row.getCell(49)?.text?.trim().toUpperCase(),
                        date_of_birth: excelSerialDateToYMD(row.getCell(50)?.value) ?? '',
                        address: row.getCell(51)?.text?.trim().toUpperCase(),
                        province: findRegionIdByName(provinces, row.getCell(52)?.text?.trim().toUpperCase()) ?? '',
                        city: findRegionIdByName(cities, row.getCell(53)?.text?.trim().toUpperCase()) ?? '',
                        district: findRegionIdByName(districts, row.getCell(54)?.text?.trim().toUpperCase()) ?? '',
                        village: findRegionIdByName(villages, row.getCell(55)?.text?.trim().toUpperCase()) ?? '',
                        postal_code: row.getCell(56)?.text?.trim().toUpperCase(),
                        job: normalizeOccupation(row.getCell(57)?.text?.trim().toUpperCase()),
                        income_per_month: normalizeIncome(row.getCell(58)?.text?.trim().toUpperCase()),
                        relationship: 'MOTHER' as 'FATHER' | 'MOTHER',
                        is_guardian: false,
                        phone_number_sec: "",
                    }
                ],
                // school_name: schoolName,
                // school,
            };

            // const saveStudent = await studentService.create(dataStudent, null, 'IMPORT');

            // const resultStudent = saveStudent;
            // resultStudent.id = saveStudent?.id;
            // students.push(resultStudent);
            // // const resStudent
            // console.log(`[SAVED STUDENT] Name : ${studentName} - NISN : ${studentNISN} - Save Student : ${JSON.stringify(saveStudent)}`);
            // await new Promise(resolve => setTimeout(resolve, 3000));
            // console.log('----------- ** [END IMPORT DATA REGISTRATION STUDENTS] ** -----------')
        } catch (err) {
            console.error('ERROR ROW:', row.number, err);
            continue;
        }
    }

    await new Promise(resolve => setTimeout(resolve, 5000));
    for (const student of students) {
        console.log('----------- ** [START INVOICE DATA REGISTRATION STUDENTS] ** -----------')
        console.log('GENERATE INVOICE FOR STUDENT ID : ', student?.id)
        const invoice = await apiClient({
            method: 'GET',
            url: `${process.env.PAYMENT_SERVICE_HOST}/invoice/student/${student?.id}`,
        })

        console.log('INVOICE CREATED : ', JSON.stringify(invoice))

        const payInvoice = await apiClient({
            method: 'POST',
            url: `${process.env.PAYMENT_SERVICE_HOST}/invoice/pay`,
            payload: {
                invoice_id: invoice?.data?.id,
            }
        })
        console.log('INVOICE PAID : ', JSON.stringify(payInvoice))

        await new Promise(resolve => setTimeout(resolve, 3000));
        const validateInvoice = await apiClient({
            method: 'POST',
            url: `${process.env.PAYMENT_SERVICE_HOST}/invoice/internal/validate/${invoice?.data?.id}`,
        })

        console.log('INVOICE VALIDATED : ', JSON.stringify(validateInvoice))
        await new Promise(resolve => setTimeout(resolve, 3000));

        console.log('----------- ** [END INVOICE DATA REGISTRATION STUDENTS] ** -----------')
    }

    return students;
}

async function EntranceExam(buffer: Buffer | Uint8Array): Promise<any> {
    const workbook = new ExcelJS.Workbook();
    // Force data to Uint8Array to avoid Node Buffer generic typing conflict
    const data: Uint8Array =
        buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);

    // ExcelJS type definitions are incompatible with Node Buffer generics.
    // Call through `any` at the library boundary (runtime-safe).
    const xlsx = workbook.xlsx as any;
    await xlsx.load(data);

    const worksheet = workbook.worksheets[0];
    if (!worksheet) {
        throw new Error('Worksheet tidak ditemukan');
    }

    const headerRow = worksheet.getRow(1);

    if (!headerRow || headerRow.cellCount === 0) {
        throw new Error('Header Excel kosong atau tidak ditemukan');
    }

    const headers: Record<string, number> = {};

    headerRow.eachCell({ includeEmpty: false }, (cell, col) => {
        const header = cell.text?.trim();
        if (header) {
            headers[header] = col;
        }
    });

    const FAILED_VALUES = [
        "TIDAK LULUS",
        "TDK LULUS",
        "GAGAL",
        "BELUM LULUS",
        "FAIL",
        "FAILED",
        "TIDAK LOLOS",
        "BELUM LOLOS",
        "TIDAK MEMENUHI",
        "0"
    ];

    const students: any[] = [];

    const entranceExamResult = [];
    const rows = worksheet.getRows(2, worksheet.rowCount - 1) || [];
    for (const row of rows) {
        try {
            const no = row.getCell(1).value;
            const regNumber = row.getCell(2)?.text;
            const fStudentName = row.getCell(3)?.text;

            if (Number.isInteger(no)) {
                const trx_id = generateRegistrationNumber(regNumber)
                const student = await findStudent({
                    registrations: {
                        registration_number: regNumber
                    }
                })

                const firstPayment = getNumberFromCell(row.getCell(8));
                const secondPayment = getNumberFromCell(row.getCell(9));
                const totalPayment = firstPayment + secondPayment;
                const examStatus = (FAILED_VALUES.includes(row.getCell(6)?.text) ? "FAILED" : "PASSED")

                console.log('STUDENT ID : ', student?.id)
                console.log('STUDENT NAME : ', student?.name)
                console.log('EXAM STATUS : ', examStatus)
                console.log('REGISTRATION NUMBER : ', regNumber)
                console.log('FIRST PAYMENT : ', firstPayment)
                console.log('SECOND PAYMENT : ', secondPayment)
                console.log('TOTAL PAYMENT : ', totalPayment)
                // console.log('REG NUMBER CONVERT : ', generateRegistrationNumber(regNumber))
                // console.log('TOTAL PAYMENT : ', totalPayment)
                // console.log(fStudentName.toUpperCase() === student?.name.toUpperCase())

                let virtual_account = null

                if (examStatus === 'PASSED') {
                    virtual_account = await apiClient({
                        method: 'POST',
                        url: process.env.PAYMENT_SERVICE_HOST + '/virtual/account/create-va',
                        payload: {
                            billing_type: 'i',
                            trx_id: trx_id,
                            student_id: student?.id,
                            nisn: student?.nisn,
                            amount: String(totalPayment),
                            cust_name: student?.name,
                            cust_phone: student?.phone_number ?? "0000",
                            desc: 'Virtual Account Untuk Biaya Pembayaran Uang Masuk',
                            prefix: 'BMS',
                        }
                    })
                }

                console.log('VIRTUAL ACCOUNT RESPONSE : ', JSON.stringify(virtual_account))
                const va_number = virtual_account?.success
                    ? virtual_account?.data?.va_number ?? "-"
                    : "-";

                const dataRow = {
                    student_id: student?.id,
                    criteria: row.getCell(6).text,
                    va_number: va_number,
                    first_payment: String(firstPayment),
                    second_payment: String(secondPayment)
                }
                console.log('DATA ROW : ', dataRow)

                await createStudentEntranceExam(dataRow)

                await updateStudentRegistrationModel({
                    exam_status: examStatus as StudentRegisterExamStatus
                }, {
                    student_id: student?.id
                })

                entranceExamResult.push({
                    no: no,
                    reg_number: regNumber,
                    name: fStudentName,
                    gender: row.getCell(4)?.text,
                    reg_path: row.getCell(5)?.text,
                    criteria: row.getCell(6)?.text,
                    va_number: va_number,
                    first_payment: row.getCell(8)?.text,
                    second_payment: row.getCell(9)?.text
                })
                // console.log('-------------------- ** --------------------')
            }
        } catch (err) {
            console.error('ERROR ROW:', row.number, err);
            continue;
        }
    }

    console.log('EXAM RESULT : ', JSON.stringify(entranceExamResult))

    return await _exportEntranceExamResultToExcel(entranceExamResult)
}

async function _exportEntranceExamResultToExcel(data: any[]) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Exam Result");

    // Header
    worksheet.columns = [
        { header: "NO", key: "no", width: 5 },
        { header: "NO. UJIAN", key: "reg_number", width: 20 },
        { header: "NAMA", key: "name", width: 30 },
        { header: "JK", key: "gender", width: 12 },
        { header: "JALUR PENDAFTARAN", key: "reg_path", width: 20 },
        { header: "KRITERIA KELULUSAN", key: "criteria", width: 15 },
        { header: "VA NUMBER", key: "va_number", width: 25 },
        { header: "PEMBAYARAN TAHAP 1", key: "first_payment", width: 15 },
        { header: "PEMBAYARAN TAHAP 2", key: "second_payment", width: 15 },
    ];

    // Style header (opsional tapi cakep)
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).alignment = { vertical: "middle", horizontal: "center" };

    // Isi data
    data.forEach(item => {
        worksheet.addRow(item);
    });

    // Border (opsional)
    worksheet.eachRow((row) => {
        row.eachCell(cell => {
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });
    });

    return workbook;
}

const importService = {
    DataRegistration,
    EntranceExam
}

export default importService;