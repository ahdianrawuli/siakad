import { getSchoolDetail, getSchoolPpdbActive } from './api-client/school.client'

import HttpError from "../utils/error-handler.utils"
import {
    formatDate,
    groupByWeek,
    groupByMonth,
} from '../utils/general.utils'

import reportService from './report.service';
import registrationService from './registration.service';
import {
    setHeader,
    styleSheet,
    addRow,
    merge,
    reportByGroupedRange
} from "../utils/excel-helper.utils"
import { autoFitColumns } from '../utils/excel-auto-fit.utils'

import ExcelJS from "exceljs";

async function _reportByAll(payload: any, school: any, workbook: any) {
    const sheet = workbook.addWorksheet("All");

    setHeader(sheet, ["No", "JALUR PENDAFTARAN", "PUTRA", "PUTRI", "JUMLAH"]);
    sheet.columns = [
        { key: "no", width: 8 },
        { key: "path", width: 25 },
        { key: "putra", width: 15 },
        { key: "putri", width: 15 },
        { key: "sum", width: 15 },
    ];

    const summary = await reportService.summary.registration_path(
        { filter: "all", filterDateRanges: "" },
        school.data.id
    );

    let totalPutra = 0, totalPutri = 0, total = 0;

    summary.forEach((s: any, i: number) => {
        const male = s.data?.LAKI_LAKI ?? 0;
        const female = s.data?.PEREMPUAN ?? 0;
        const sum = male + female;

        addRow(sheet, [i + 1, s.path?.name, male, female, sum]);

        totalPutra += male;
        totalPutri += female;
        total += sum;
    });

    const totalRow = addRow(sheet, ["TOTAL", "", totalPutra, totalPutri, total], 22);
    totalRow.font = { bold: true };
    merge(sheet, totalRow.number, 1, totalRow.number, 2);

    styleSheet(sheet);
    autoFitColumns(sheet);
}

async function reportByRegistrationPath(payload: any, params: any): Promise<any> {
    const school = await getSchoolDetail(params.school_id);

    if (!school?.data) {
        throw new HttpError("Sekolah tidak ditemukan!", 404);
    }

    const workbook = new ExcelJS.Workbook();

    await _reportByAll(payload, school, workbook)
    await reportByGroupedRange(
        workbook,
        payload,
        school.data.id,
        {
            sheetName: "Weekly",
            headerLabel: "MINGGU",
            groupFn: groupByWeek,
            filterType: "weekly",
        },
        reportService.summary.registration_path,
        formatDate
    );
    await reportByGroupedRange(
        workbook,
        payload,
        school.data.id,
        {
            sheetName: "Monthly",
            headerLabel: "BULAN",
            groupFn: groupByMonth,
            filterType: "monthly",
        },
        reportService.summary.registration_path,
        formatDate
    );

    return workbook;
}

const exportService = {
    report: {
        registrationPath: reportByRegistrationPath
    }
}

export default exportService;