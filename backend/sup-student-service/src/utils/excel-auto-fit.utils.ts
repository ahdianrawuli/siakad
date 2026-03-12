// src/utils/excelAutoFit.ts
import ExcelJS from "exceljs";

export type AutoFitOptions = {
    minWidth?: number;
    maxWidth?: number;
    padding?: number; // jumlah karakter tambahan
};

/**
 * Auto-fit column width berdasarkan isi header + cell.
 * Aman untuk TypeScript (tidak memanggil `column.eachCell`).
 */
export function autoFitColumns(
    worksheet: ExcelJS.Worksheet,
    options: AutoFitOptions = {}
) {
    const { minWidth = 2, maxWidth = 50, padding = 1 } = options;

    // pastikan ada sesuatu di worksheet
    if (!worksheet) return;

    // loop berdasarkan index kolom yang pasti ada
    for (let colIdx = 1; colIdx <= worksheet.columnCount; colIdx++) {
        let maxLength = 0;

        if (colIdx === 1) continue;
        // per baris (termasuk header baris 1)
        for (let rowIdx = 1; rowIdx <= worksheet.rowCount; rowIdx++) {
            const row = worksheet.getRow(rowIdx);
            if (!row) continue;

            const cell = row.getCell(colIdx);
            if (!cell) continue;

            const val = cell.value;
            let text = "";

            if (val === null || val === undefined) {
                text = "";
            } else if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
                text = String(val);
            } else if (typeof val === "object") {
                // richText (array)
                if ((val as any).richText && Array.isArray((val as any).richText)) {
                    text = (val as any).richText.map((t: any) => String(t.text)).join("");
                } else if ((val as any).text !== undefined) {
                    // hyperlink or object with text prop
                    text = String((val as any).text);
                } else {
                    // fallback: try stringify, but guard untuk circular
                    try {
                        text = JSON.stringify(val);
                    } catch {
                        text = String(val);
                    }
                }
            } else {
                text = String(val);
            }

            // jika multi-line, ambil panjang baris terpanjang
            const longestLineLength = text.split("\n").reduce((acc, cur) => Math.max(acc, cur.length), 0);
            if (longestLineLength > maxLength) maxLength = longestLineLength;
        }

        const calculated = Math.min(Math.max(maxLength + padding, minWidth), maxWidth);
        const column = worksheet.getColumn(colIdx);
        if (column) column.width = calculated;
    }
}