"use client";
import { X } from "lucide-react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { DataTableViewOptions } from "./data-table-view-options";

export function DataTableToolbar({ table, onSearch, filters = [], onFilterChange, serverFilters }) {
    const [value, setValue] = useState("");

    useEffect(() => {
        const handler = setTimeout(() => {
            onSearch(value);
        }, 500);

        return () => clearTimeout(handler);
    }, [value, onSearch]);

    const hasActiveFilter = value.trim() !== "" || Object.keys(serverFilters || {}).length > 0;

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                <Input
                    placeholder="Search ..."
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="h-8 min-w-[200px] max-w-sm"
                />

                <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
                    <div className="flex flex-wrap justify-end gap-2">
                        {filters.map((filter) => {
                            const col = table.getColumn(filter.column);
                            if (!col) return null;

                            return (
                                <DataTableFacetedFilter
                                    key={filter.column}
                                    column={col}
                                    title={filter.title}
                                    options={filter.options}
                                    onChange={(val) => onFilterChange(filter.column, val)}
                                />
                            );
                        })}
                    </div>

                    {/* 🔄 Tombol reset */}
                    {hasActiveFilter && (
                        <Button
                            variant="outline"
                            onClick={() => {
                                setValue("");
                                onSearch("");
                                filters.forEach((f) => onFilterChange(f.column, ""));
                                table.resetColumnFilters();
                            }}
                            className="h-8 px-2 lg:px-3"
                        >
                            Reset
                            <X className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
                        </Button>
                    )}

                    <DataTableViewOptions table={table} />
                </div>
            </div>
        </>
    );
}