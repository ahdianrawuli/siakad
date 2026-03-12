import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
    DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

export default function DialogConfirm({
    open,
    onOpenChange,
    title = "Konfirmasi",
    description = "",
    confirmText = "Ya",
    cancelText = "Batal",
    onConfirm,
    size = "lg",
    text = "",
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange} >
            <DialogContent size={size} className="z-[99994]" overlayClass="z-[99993]">
                <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                    <div className="flex flex-col">
                        <DialogTitle className="text-default-900">{title}</DialogTitle>
                        <DialogDescription className="text-sm text-gray-500 mt-1">{description}</DialogDescription>
                    </div>
                </DialogHeader>
                <div className="min-h-[80px] sm:h-[80px] max-h-[60vh] overflow-y-auto">
                    {text && <div className="p-4 text-base text-center text-gray-500">{text}</div>}
                </div>
                <div className="flex justify-end gap-4 border-t-2 p-4">
                    <DialogClose asChild>
                        <Button
                            color="destructive"
                            autoFocus={true}
                            className="min-w-[120px]"
                        >
                            {cancelText}
                        </Button>
                    </DialogClose>
                    <Button
                        onClick={async () => {
                            if (onConfirm) await onConfirm();
                            onOpenChange(false);
                        }}
                        className="min-w-[120px]"
                    >
                        {confirmText}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}