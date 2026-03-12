import ExcelJS from "exceljs";
import { autoFitColumns } from '../utils/excel-auto-fit.utils'

// ==========================
// HEADER
// ==========================
export function setHeader(sheet: ExcelJS.Worksheet, headers: string[]) {
    const row = sheet.addRow(headers);
    row.font = { bold: true };
    row.alignment = { horizontal: "center", vertical: "middle" };
}

// ==========================
// STYLING TIAP CELL
// ==========================
export function styleSheet(
    sheet: ExcelJS.Worksheet,
    options: { leftCols?: number[] } = {}
) {
    const leftCols = options.leftCols ?? [];

    sheet.eachRow((row) => {
        const isSubTotalRow = row.getCell(2).value === "SUB TOTAL";
        const isTotalRow = row.getCell(1).value === "TOTAL";

        row.eachCell((cell) => {
            const col = Number(cell.col);

            cell.alignment = {
                vertical: "middle",
                horizontal:
                    (!isSubTotalRow && !isTotalRow && leftCols.includes(col))
                        ? "left"
                        : "center"
            };

            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" },
            };
        });
    });
}

// ==========================
// ROW ADDER
// ==========================
export function addRow(sheet: ExcelJS.Worksheet, values: any[], height = 18) {
    const row = sheet.addRow(values);
    row.height = height;
    return row;
}

// ==========================
// MERGE RANGE SIMPLE
// ==========================
export function merge(sheet: ExcelJS.Worksheet, r1: number, c1: number, r2: number, c2: number) {
    sheet.mergeCells(r1, c1, r2, c2);
}

// ==========================
// GENERIC GROUPED REPORT
// ==========================
type GroupReportOptions = {
    sheetName: string;
    headerLabel: string;
    groupFn: (dates: string[]) => Record<string, string>;
    filterType: "weekly" | "monthly";
};

export async function reportByGroupedRange(
    workbook: ExcelJS.Workbook,
    payload: { date_ranges: string },
    schoolId: string,
    options: GroupReportOptions,
    fetchSummary: (params: { filter: string; filterDateRanges: string }, schoolId: string) => Promise<any[]>,
    formatDate: (date: string) => string
) {
    const { sheetName, headerLabel, groupFn, filterType } = options;

    const sheet = workbook.addWorksheet(sheetName);

    setHeader(sheet, [
        "No",
        headerLabel,
        "RENTANG TANGGAL",
        "JALUR PENDAFTARAN",
        "PUTRA",
        "PUTRI",
        "JUMLAH",
    ]);

    sheet.columns = [
        { key: "no", width: 6 },
        { key: "label", width: 20 },
        { key: "range", width: 35 },
        { key: "path", width: 25 },
        { key: "male", width: 12 },
        { key: "female", width: 12 },
        { key: "total", width: 12 },
    ];

    const groups = groupFn(payload.date_ranges.split(","));
    const keys = Object.keys(groups);

    let rowCursor = 2;
    let no = 1;
    let totalMale = 0;
    let totalFemale = 0;
    let grandTotal = 0;

    for (const key of keys) {
        const [start, end] = groups[key].split(" s/d ");
        const rangeText = `${formatDate(start)} s/d ${formatDate(end)}`;

        const data = await fetchSummary(
            { filter: filterType, filterDateRanges: groups[key] },
            schoolId
        );

        const startRow = rowCursor;
        let subMale = 0;
        let subFemale = 0;
        let subTotal = 0;
        let items = 0;

        data.forEach((item: any, index: number) => {
            const male = item.data?.LAKI_LAKI ?? 0;
            const female = item.data?.PEREMPUAN ?? 0;
            const total = male + female;

            addRow(sheet, [
                index === 0 ? no : "",
                index === 0 ? key : "",
                index === 0 ? rangeText : "",
                item.path?.name ?? "-",
                male,
                female,
                total,
            ]);

            subMale += male;
            subFemale += female;
            subTotal += total;
            rowCursor++;
            items++;
        });

        addRow(sheet, ["", "SUB TOTAL", "", "", subMale, subFemale, subTotal], 22).font = { bold: true };

        merge(sheet, startRow, 1, rowCursor, 1);
        merge(sheet, startRow, 2, startRow + items - 1, 2);
        merge(sheet, startRow, 3, startRow + items - 1, 3);
        merge(sheet, rowCursor, 2, rowCursor, 4);

        totalMale += subMale;
        totalFemale += subFemale;
        grandTotal += subTotal;

        rowCursor++;
        no++;
    }

    const totalRow = addRow(
        sheet,
        ["TOTAL", "", "", "", totalMale, totalFemale, grandTotal],
        22
    );
    totalRow.font = { bold: true };
    merge(sheet, totalRow.number, 1, totalRow.number, 4);

    styleSheet(sheet, { leftCols: [4] });
    autoFitColumns(sheet);
}

export function getNumberFromCell(cell: ExcelJS.Cell | null | undefined): number {
    if (!cell || cell.value == null) return 0;

    // Kalau excel isinya number murni
    if (typeof cell.value === "number") {
        return cell.value;
    }

    // Kalau hasil formula
    if (typeof cell.value === "object" && "result" in cell.value) {
        return Number(cell.value.result) || 0;
    }

    // Kalau string (misal: "1.000", "Rp 2,500")
    if (typeof cell.value === "string") {
        const cleaned = cell.value.replace(/[^\d.-]/g, "");
        return Number(cleaned) || 0;
    }

    return 0;
}