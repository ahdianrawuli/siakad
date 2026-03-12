import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";
import { CupBar, NoteIcon, CheckShape, Spam } from "@/components/svg";

const SummaryPageView = ({ trans }) => {
    const data = [
        {
            text: "Total Siswa Lunas",
            total: "0",
            color: "primary",
        },
        {
            text: "Total Siswa Belum Lunas",
            total: "0",
            color: "warning",
        },
        {
            text: "Pembayaran Pending",
            total: "0",
            color: "success",
        },
        {
            text: "Gagal Pembayaran",
            total: "0",
            color: "destructive",
        },
    ];

    return (
        <>
            {data.map((item, index) => (
                <div
                    key={`reports-state-${index}`}
                    className={cn(
                        "flex flex-col gap-1.5 p-4 rounded-sm overflow-hidden bg-primary/10  items-start relative before:absolute before:left-1/2 before:-translate-x-1/2 before:bottom-1 before:h-[2px] before:w-9 before:bg-primary/50 dark:before:bg-primary-foreground before:hidden ",
                        {
                            "bg-primary/40  dark:bg-primary/70": item.color === "primary",
                            "bg-orange-50 dark:bg-orange-500": item.color === "warning",
                            "bg-green-50 dark:bg-green-500": item.color === "success",
                            "bg-red-50 dark:bg-red-500 ": item.color === "destructive",
                        }
                    )}
                >
                    <span
                        className={cn(
                            "h-[95px] w-[95px] rounded-full bg-primary/40 absolute -top-8 -right-8 ring-[20px] ring-primary/30",
                            {
                                "bg-primary/50  ring-primary/20 dark:bg-primary dark:ring-primary/40": item.color === "primary",
                                "bg-orange-200 ring-orange-100 dark:bg-orange-300 dark:ring-orange-400": item.color === "warning",
                                "bg-green-200 ring-green-100 dark:bg-green-300 dark:ring-green-400": item.color === "success",
                                "bg-red-200 ring-red-100 dark:bg-red-300 dark:ring-red-400": item.color === "destructive",
                            }
                        )}
                    ></span>
                    <span className="mt-3 text-sm text-default-800 dark:text-primary-foreground font-medium capitalize relative z-10">
                        {item.text}
                    </span>
                    <div className="flex items-center gap-1">
                        <span className="text-lg font-semibold text-default-900  dark:text-primary-foreground">{item.total}</span>
                    </div>
                </div>
            ))}
        </>
    )
}

export default SummaryPageView;