"use client";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,

} from "@/components/ui/dialog";

import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export default function ViewDetail({
    variant = 'dialog',
    title,
    description,
    detailView,
    size = "5xl",
    onOpen,
    trigger,
    triggerText,
}) {
    const [open, setOpen] = useState(false);

    const openModalView = () => {
        if (onOpen) onOpen();
        setOpen(true);
    };

    const closeModalView = () => {
        setOpen(false)
    }

    const colSpanMap = {
        1: 'col-span-12',
        2: 'col-span-6',
        3: 'col-span-4',
        4: 'col-span-3',
        6: 'col-span-2',
        12: 'col-span-1'
    };

    const TriggerButton = (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onClick={openModalView}
                        size="icon"
                        variant="outline"
                        color="success"
                        className="h-9 w-9 mr-2"
                    >
                        <Icon icon="heroicons:eye" className="h-6 w-6" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent color="success">
                    <p>Lihat Detail</p>
                    <TooltipArrow className=" fill-success" />
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )

    const TriggerTextButton = (
        <div
            className="cursor-pointer text-primary font-semibold grid grid-cols-[1fr_auto] gap-2 w-full items-center"
            onClick={openModalView}
        >
            <span className="break-words">
                {triggerText}
            </span>

            <Icon
                icon="heroicons:eye"
                className="h-5 w-5 shrink-0 justify-self-end"
            />
        </div>
    )

    if (variant === 'sheet') {
        return (
            <>
                {trigger === 'button' ? TriggerButton : TriggerTextButton}
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetContent side="right" className="max-w-4xl p-0">
                        <SheetHeader className="py-3 pl-3.5 border-b-1 shadow-md">
                            <SheetTitle>{title}</SheetTitle>
                            <SheetDescription>
                                {description}
                            </SheetDescription>
                        </SheetHeader>
                        <div className="flex flex-col overflow-y-auto custom-scrollbar py-4 px-5" style={{ height: "calc(100vh - 150px)" }}>
                            {
                                Object.entries(detailView).map(([keyDetail, detail]) => (
                                    detail.map((group, keyGroup) => (
                                        <div key={`dialog-detail-${keyGroup}`} className="py-4">
                                            <div key={`div-group-${keyGroup}`} className="grid grid-cols-12 gap-x-[20px] gap-y-3 pb-5 border-b">
                                                {
                                                    group?.title && (
                                                        <label className="col-span-12 mb-1 font-semibold text-md uppercase">
                                                            {group.title}
                                                        </label>
                                                    )
                                                }
                                                {
                                                    group.rows.map((row, krow) => {
                                                        const getHeight = (rows) => 20 * rows + 26;

                                                        const rows = row?.rows ?? 1;
                                                        const height = row?.type === 'input' ? 40 : getHeight(rows);

                                                        return (
                                                            <div
                                                                key={`div-group-row-${krow}`}
                                                                className={cn("text-[15px]", colSpanMap[row.col] ?? "col-span-12")}
                                                            >
                                                                <div
                                                                    className={cn(
                                                                        "w-full group leading-6",
                                                                        (row.type === "flextext" || row.type === "flextextarea") && "flex flex-row"
                                                                    )}
                                                                >
                                                                    {row.type === "subtitle" ? (
                                                                        <span className="flex items-center font-semibold text-gray-700 mb-1 uppercase">
                                                                            <Icon icon="fluent-mdl2:radio-bullet" width="20" height="20" />
                                                                            {row.label}
                                                                        </span>
                                                                    ) : row.type === "separator" ? (
                                                                        <span className="block border-b my-2"></span>
                                                                    ) : (
                                                                        <>
                                                                            {/* Label */}
                                                                            <label
                                                                                htmlFor={row?.name}
                                                                                className={cn(
                                                                                    (row.type === "flextext" || row.type === "flextextarea") && "inline-flex",
                                                                                    "block font-semibold text-gray-700 mb-1"
                                                                                )}
                                                                            >
                                                                                {row?.label}
                                                                                {(row.type === "flextext" || row.type === "flextextarea") && (
                                                                                    <span className="mx-2">:</span>
                                                                                )}
                                                                            </label>

                                                                            {/* Value */}
                                                                            <label
                                                                                htmlFor={row?.name}
                                                                                style={{ "--dynamic-h": `${height}px` }}
                                                                                className={cn(
                                                                                    row.type === "flextext" || row.type === "flextextarea"
                                                                                        ? "flex"
                                                                                        : "block border rounded-sm py-2 px-3 border-gray-200 font-normal text-gray-700 mb-1 h-[var(--dynamic-h)]"
                                                                                )}
                                                                            >
                                                                                {row?.value ?? "-"}
                                                                            </label>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    })
                                                }
                                            </div>
                                        </div>
                                    ))
                                ))
                            }
                        </div>
                        <div className="pt-4 px-6 border-t-2">
                            <div className="flex justify-end gap-3">
                                <SheetClose asChild className="max-w-[150px]">
                                    <Button color="warning" variant="outline" size="xs" className="flex-1 min-w-[150px]">Close</Button>
                                </SheetClose>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </>
        )
    }

    return (
        <>
            {trigger === 'button' ? TriggerButton : TriggerTextButton}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent size={size}>
                    <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                        <div className="flex flex-col">
                            <DialogTitle className="text-default-900">{title}</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1">
                                {description}
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    <div className="h-[300px] sm:h-[600px] max-h-[60vh] overflow-y-auto">
                        {/* <ScrollArea className="h-full max-h-[60vh] overflow-y-auto"> */}
                        {
                            Object.entries(detailView).map(([keyDetail, detail]) => (
                                detail.map((group, keyGroup) => (
                                    <div key={`dialog-detail-${keyGroup}`} className="py-4 px-3 -mt-2">
                                        <div key={`div-group-${keyGroup}`} className="grid grid-cols-12 gap-x-[20px] gap-y-3 pb-5 px-3 border-b">
                                            {group?.title && (
                                                <label className="col-span-12 mb-1 font-semibold text-base uppercase">
                                                    {group.title}
                                                </label>
                                            )}
                                            {
                                                group.rows.map((row, krow) => (
                                                    <div key={`div-group-row-${krow}`} className={colSpanMap[row.col] ?? 'col-span-12'}>
                                                        <div className="w-full group">
                                                            <label htmlFor={row?.name} className="block font-semibold text-gray-700 mb-1">
                                                                {row?.label}
                                                            </label>
                                                            <label htmlFor={row?.name} className={`block border rounded-sm py-2 px-3 border-gray-200 font-normal text-gray-700 ${row.type === 'textarea' ? "min-h-[60px]" : "min-h-[40px]"} mb-1`}>
                                                                {row?.value ?? "-"}
                                                            </label>
                                                        </div>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                ))
                            ))
                        }
                        {/* </ScrollArea> */}
                    </div>
                    <div className="flex justify-end gap-4 border-t-2 p-4">
                        <DialogClose asChild>
                            <Button
                                color="destructive"
                                autoFocus={true}
                                variant="soft"
                                className="min-w-[136px]"
                            >
                                Close
                            </Button>
                        </DialogClose>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}
