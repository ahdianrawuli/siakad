import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useEffect, useState } from "react";

export default function StudentBulkPicker({ students, value = [], onChange }) {
    const [search, setSearch] = useState("");

    const filtered = students.filter(s =>
        s.label.toLowerCase().includes(search.toLowerCase())
    );

    const toggle = (id) => {
        if (value.includes(id))
            onChange(value.filter(v => v !== id));
        else
            onChange([...value, id]);
    };

    const toggleAll = () => {
        const ids = filtered.map(s => s.value);
        if (allSelected) onChange(value.filter(v => !ids.includes(v))); // unselect filtered
        else onChange([...new Set([...value, ...ids])]); // select filtered
    };
    const allSelected =
        filtered.length > 0 &&
        filtered.every(s => value.includes(s.value));

    const resetAll = () => onChange([]);

    return (
        <div className="border rounded p-3 space-y-2">
            <Input placeholder="Cari siswa..." value={search} onChange={e => setSearch(e.target.value)} />

            <div className="flex items-center gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked={allSelected} onCheckedChange={toggleAll} />
                    Pilih Semua
                </label>

                <button type="button" className="underline text-red-500" onClick={resetAll}>
                    Reset
                </button>
            </div>


            <div className="max-h-64 overflow-auto space-y-1">
                {filtered.map(s => (
                    <label key={s.value} className="flex items-center gap-2 text-sm cursor-pointer">
                        <Checkbox checked={value.includes(s.value)} onCheckedChange={() => toggle(s.value)} />
                        {s.label}
                    </label>
                ))}
            </div>

            <div className="text-xs text-gray-500">
                {value.length} siswa dipilih
            </div>
        </div>
    );
}
