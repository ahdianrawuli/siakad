import Registrations from "@/app/(cms)/cms/(dashboard)/dashboard/pages/registrations";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { formatCurrency } from "@/lib/utils";
import noProfilePict from "@/public/images/other/no-profile-picture.png";

const RegistrationResultModal = ({ isResultOpen, setIsResultOpen, registration }) => {
    if (!registration) return null;

    const isPass = registration.exam_status === "PASSED" ?? false;
    const firstPayment = registration?.student?.studentEntranceExam?.first_payment;
    const secondPayment = registration?.student?.studentEntranceExam?.second_payment
    const totalPayment = Number(firstPayment) + Number(secondPayment);

    return (
        <Dialog open={isResultOpen} onOpenChange={setIsResultOpen}>
            <DialogContent className="max-w-[95vw] sm:max-w-2xl lg:max-w-4xl rounded-lg p-0 overflow-hidden">

                {/*  HEADER  */}
                <DialogHeader className="px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 text-center space-y-2 sm:space-y-3">
                    <DialogTitle
                        className={`text-center text-2xl sm:text-3xl font-extrabold ${isPass ? "text-green-600" : "text-red-600"
                            }`}
                    >
                        {isPass ? "Alhamdulillah!" : "Terima Kasih Sudah Berjuang!"}
                    </DialogTitle>

                    <DialogDescription className="text-center text-base sm:text-lg font-semibold text-foreground">
                        {isPass
                            ? "Selamat, Anda Diterima"
                            : "Mohon maaf, hasil seleksi Anda belum memenuhi standar penerimaan kami saat ini."}
                    </DialogDescription>

                    <p className="text-center text-xs sm:text-sm text-muted-foreground">
                        {isPass
                            ? "Kami dengan senang hati menginformasikan bahwa pendaftaran Anda telah diterima."
                            : "Kami menghargai partisipasi Anda dan berharap kesuksesan di kesempatan lain."}
                    </p>
                </DialogHeader>

                <div className="px-4 sm:px-6 lg:px-8 py-4 space-y-4">
                    {/* IDENTITAS */}
                    <div className="flex flex-col sm:flex-row gap-2 items-center border rounded-xl p-4">
                        <img
                            src={registration.student.photo || noProfilePict.src}
                            alt="Foto Santri"
                            className="w-20 h-20 rounded-full object-cover"
                        />

                        <div className="flex-1 w-full space-y-2">
                            <div>
                                <p className="text-xs text-muted-foreground">NAMA LENGKAP</p>
                                <p className="font-semibold">{registration.student.name}</p>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                                <div>
                                    <p className="text-xs text-muted-foreground">NOMOR UJIAN</p>
                                    <span
                                        className={`inline-block px-3 py-1 rounded-md text-sm font-semibold ${isPass
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {registration.registration_number}
                                    </span>
                                </div>

                                <div className="sm:text-right">
                                    <p className="text-xs text-muted-foreground">
                                        KRITERIA KELULUSAN
                                    </p>
                                    <p
                                        className={`font-semibold ${isPass ? "text-green-600" : "text-red-600"
                                            }`}
                                    >
                                        {registration?.student?.studentEntranceExam?.criteria}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PEMBAYARAN (LULUS ONLY) */}
                    {isPass && (
                        <div className="border border-blue-200 bg-blue-50 rounded-xl p-4 space-y-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                                <p className="font-semibold text-blue-700">
                                    NOMOR VIRTUAL ACCOUNT (BNI)
                                </p>
                                <span className="px-3 py-1 bg-white border rounded-md font-mono text-blue-700 text-sm">
                                    {registration?.student?.studentEntranceExam?.va_number ?? "-"}
                                </span>
                            </div>

                            <div className="text-sm space-y-2">
                                <div className="flex justify-between">
                                    <span>Pembayaran {secondPayment > 0 && ("Tahap 1")}</span>
                                    <span>{formatCurrency(registration?.student?.studentEntranceExam?.first_payment)}</span>
                                </div>
                                {secondPayment > 0 && (
                                    <div className="flex justify-between">
                                        <span>Pembayaran Tahap 2</span>
                                        <span>{formatCurrency(registration?.student?.studentEntranceExam?.second_payment)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between font-semibold text-blue-700 pt-2 border-t">
                                    <span>TOTAL PEMBAYARAN</span>
                                    <span>{formatCurrency(totalPayment)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/*  FOOTER  */}
                <div className="flex flex-col sm:flex-row justify-end gap-4self-stretch">
                    <DialogClose asChild>
                        <Button
                            className={`w-full rounded-none ${isPass
                                ? "bg-green-600 hover:bg-green-700"
                                : "bg-red-600 hover:bg-red-700"
                                }`}
                        >
                            Close
                        </Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RegistrationResultModal;
