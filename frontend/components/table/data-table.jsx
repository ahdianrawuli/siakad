"use client";

import { flexRender } from "@tanstack/react-table";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils"

export function DataTable({ table, stickyFirst = false }) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header, col) => {
                                const width = `w-[${header.column.columnDef?.width}]` || ""

                                return (
                                    <TableHead
                                        key={header.id}
                                        colSpan={header.colSpan}
                                        className={cn(
                                            stickyFirst && col === 0
                                                ? "text-card-foreground/80 sticky left-0 bg-background drop-shadow-md"
                                                : "",
                                            width
                                        )}
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                )
                            })}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="hover:bg-muted">
                                {row.getVisibleCells().map((cell, col) => {
                                    const tdClass = cell.column.columnDef.meta?.tdClass ?? "";

                                    return (
                                        <TableCell
                                            key={cell.id}
                                            className={cn(
                                                tdClass,
                                                stickyFirst && col === 0
                                                    ? "text-card-foreground/80 sticky left-0 bg-background hover:bg-muted drop-shadow-md"
                                                    : ""
                                            )}
                                        >
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    )
                                })}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={table.getAllColumns().length}
                                className="h-24 text-center text-base"
                            >
                                No results.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
