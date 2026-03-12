
import { cn } from "@/lib/utils"

const colSpanMap = {
    1: 'col-span-12',
    2: 'col-span-12 md:col-span-6',
    3: 'col-span-12 md:col-span-4',
    4: 'col-span-12 md:col-span-3',
    6: 'col-span-12 md:col-span-2',
    12: 'col-span-12 md:col-span-1'
};

export default function FlextextRender({ mappedDetail }) {
    return (
        <div className="flex flex-col overflow-y-auto custom-scrollbar px-5">
            {
                Object.entries(mappedDetail).map(([keyDetail, detail]) => (
                    detail.map((group, keyGroup) => (
                        <div key={`dialog-detail-${keyGroup}`} className="py-2 border-b last:border-0">
                            <div key={`div-group-${keyGroup}`} className="grid grid-cols-12 gap-x-[20px] gap-y-3 pb-3">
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
                                                                    "block font-semibold text-gray-700 mb-1 dark:text-gray-100"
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
                                                                        : "block border rounded-sm py-2 px-3 border-gray-200 font-normal text-gray-700 mb-1 h-[var(--dynamic-h)]",
                                                                    row.type === "flextextarea" && "min-h-[46px]"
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
    )
}