"use client";
import { useState } from "react";

import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import DialogConfirm from "@/components/customize/modal/dialog-confirm"

export default function Delete({
    isDisable = false
}) {
    const [open, setOpen] = useState(false);

    const handleDelete = async () => {
        console.log("Kurikulum Berhasil Di Hapus");
        // API delete
    };

    const TriggerButton = (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onClick={setOpen}
                        size="icon"
                        variant="outline"
                        color="destructive"
                        className="h-9 w-9 mr-2"
                        disabled={isDisable}
                    >
                        <Icon icon="proicons:delete" className="h-6 w-6" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent color="destructive">
                    <p>Hapus Soal</p>
                    <TooltipArrow className="fill-destructive" />
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )

    return (
        <>
            {TriggerButton}
            <DialogConfirm open={open} onOpenChange={setOpen} text="Apakah Anda yakin ingin menghapus Soal?" title="Konfirmasi Hapus Soal" onConfirm={handleDelete} />
        </>
    );
}