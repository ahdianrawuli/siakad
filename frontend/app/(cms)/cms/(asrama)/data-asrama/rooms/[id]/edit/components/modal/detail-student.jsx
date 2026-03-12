"use client";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function StudentDetailRoom({ isOpen, onClose, student }) {
    if (!student) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-lg" hiddenCloseIcon={true}>
                <DialogHeader className="flex justify-between items-center p-4 border-b-2">
                    <DialogTitle>Detail Siswa</DialogTitle>
                    <DialogDescription>Informasi lengkap siswa</DialogDescription>
                </DialogHeader>

                <div className="flex flex-col items-center p-4">
                    <img
                        src={
                            student?.student_photo ||
                            "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg"
                        }
                        alt={student?.student_name}
                        className="w-32 h-32 rounded-full object-cover mb-4"
                    />
                    <div className="text-center space-y-1">
                        <p className="text-lg font-semibold">{student?.student_name}</p>
                        <p className="text-sm text-gray-600">NISN: {student?.student_nisn || "-"}</p>
                        <p className="text-sm text-gray-600">Kelas: {student?.student_class || "-"}</p>
                    </div>
                </div>

                <div className="flex justify-end p-4 border-t">
                    <DialogClose asChild>
                        <Button
                            color="destructive"
                            className="min-w-[136px]"
                            onClick={onClose}
                        >
                            Close
                        </Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    );
}
