import {
    ChevronDown,
    ChevronUp,
    ChevronsUpDown,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function DataTableColumnHeader({ column, title, className }) {
    if (!column.getCanSort()) {
        return <div className={cn(className)}>{title}</div>;
    }

    return (
        <div className={cn("flex items-center space-x-2", className)}>
            <Button
                variant="ghost"
                size="sm"
                className="-ml-3 h-8 data-[state=open]:bg-accent uppercase"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                <span>
                    {title}
                </span>
                {column.getIsSorted() === "desc" ? (
                    <ChevronUp className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
                ) : column.getIsSorted() === "asc" ? (
                    <ChevronDown className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
                ) : (
                    <ChevronsUpDown className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
                )}
            </Button>
        </div>
    );
}
