"use client";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,

} from "@/components/ui/dialog";

export default function ViewDetail({ data, title, description, detailView, size = "5xl" }) {
    const [open, setOpen] = useState(false);

    const openModalView = () => {
        setOpen(true)
    }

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

    return (
        <>
            <Button
                onClick={openModalView}
                size="icon"
                variant="outline"
                className="hover:bg-green-500 border-green-500 text-green-600 h-7 w-7"
            >
                <Icon icon="heroicons:eye" className=" h-4 w-4  " />
            </Button>

            {open && (
                <Dialog open={open} onOpenChange={closeModalView} initialFocus={null} autoFocus={false}>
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
            )}
        </>
    )
}
