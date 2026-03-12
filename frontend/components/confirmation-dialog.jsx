import React, { useTransition } from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogOverlay,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { showToast } from "@/components/customize/toast";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ConfirmationDialog = ({
    open,
    onClose,
    onConfirm,
    defaultToast = true,
    toastMessage = "Successfully Confirmed",
    titleText = "Apakah kamu yakin?",
    description = "Tindakan ini tidak dapat dikembalikan. Tindakan ini akan menghapus user dan menghapus dari server secara permanen.",
    buttonText = "Ubah",
    buttonText2 = "Mengubah",
    buttonCancel = "Batal"
}) => {
    const [isPending, startTransition] = useTransition();

    const handleConfirm = async () => {
        await onConfirm();
        onClose();
        if (defaultToast) {
            showToast('success', toastMessage, 1500)
        }
    };

    return (
        <AlertDialog open={open}>
            <AlertDialogOverlay className="z-[99991]" />
            <AlertDialogContent className="z-[99992]">
                <AlertDialogHeader>
                    <AlertDialogTitle>{titleText}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {description}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onClose}>{buttonCancel}</AlertDialogCancel>
                    <AlertDialogAction
                        color="primary"
                        className={cn(
                            isPending && "pointer-events-none"
                        )}
                        onClick={() => startTransition(handleConfirm)}
                    >
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isPending ? buttonText2 : buttonText}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default ConfirmationDialog;
