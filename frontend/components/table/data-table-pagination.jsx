import {
    ChevronsLeft,
    ChevronRight,
    ChevronLeft,
    ChevronsRight,
    Dot,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export function DataTablePagination({ table }) {
    const currentPage = table.getState().pagination.pageIndex;
    const totalPages = table.getPageCount();
    const pageNumbers = [];

    const { from, to, total } = table.getState().pagination ?? { from: 0, to: 0, total: 0 };

    if (totalPages <= 7) {
        for (let i = 0; i < totalPages; i++) {
            pageNumbers.push(i);
        }
    } else {
        if (currentPage <= totalPages - 4) {
            pageNumbers.push(currentPage, currentPage + 1);
            if (currentPage + 2 < totalPages - 2) {
                pageNumbers.push("...");
            }
            pageNumbers.push(totalPages - 2, totalPages - 1);
        } else {
            for (let i = totalPages - 4; i < totalPages; i++) {
                pageNumbers.push(i);
            }
        }
    }

    return (
        <div className="flex items-center flex-wrap gap-2 justify-between px-2">
            <div className="flex-1 text-sm text-muted-foreground whitespace-nowrap">
                {total > 0 ? (
                    <>Showing {from} to {to} of {total} results</>
                ) : (
                    <>No results found</>
                )}
            </div>
            <div className="flex flex-wrap items-center gap-6 lg:gap-8">
                <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-muted-foreground whitespace-nowrap">Rows per page</p>
                    <Select
                        value={`${table.getState().pagination.pageSize}`}
                        onValueChange={(value) => {
                            table.setPageSize(Number(value));
                        }}
                    >
                        <SelectTrigger className="h-8 w-[70px]">
                            <SelectValue placeholder={table.getState().pagination.pageSize} />
                        </SelectTrigger>
                        <SelectContent side="top">
                            {[10, 20, 30, 40, 50].map((pageSize) => (
                                <SelectItem key={pageSize} value={`${pageSize}`}>
                                    {pageSize}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex w-[100px] items-center justify-center text-sm font-medium text-muted-foreground">
                    Page {table.getState().pagination.pageIndex + 1} of{" "}
                    {table.getPageCount()}
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <span className="sr-only">Go to first page</span>
                        <ChevronsLeft className="h-4 w-4 rtl:rotate-180" />
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <span className="sr-only">Go to previous page</span>
                        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                    </Button>
                    {pageNumbers.map((page, index) =>
                        page === "..." ? (
                            <span key={index} className="flex px-2"><Dot /><Dot /></span>
                        ) : (
                            <Button
                                key={`page-${page}`}
                                onClick={() => table.setPageIndex(page)}
                                variant={page === currentPage ? "" : "outline"}
                                className="w-8 h-8"
                            >
                                {page + 1}
                            </Button>
                        )
                    )}

                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        <span className="sr-only">Go to next page</span>
                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    </Button>
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                        disabled={!table.getCanNextPage()}
                    >
                        <span className="sr-only">Go to last page</span>
                        <ChevronsRight className="h-4 w-4 rtl:rotate-180" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
