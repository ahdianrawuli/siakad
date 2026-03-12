export default function ReportTable({ students, onChange }) {

    const handleFieldChange = (nis, field, value) => {
        onChange(nis, field, value);
    };

    return (
        <div className="mt-4 border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2 text-left">No</th>
                        <th className="p-2 text-left">NISN</th>
                        <th className="p-2 text-left">Nama Siswa</th>
                        <th className="p-2 text-left">Nilai</th>
                        <th className="p-2 text-left">Predikat</th>
                        <th className="p-2 text-left">Deskripsi</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s, i) => (
                        <tr key={s.nis} className="border-t">
                            <td className="p-2">{i + 1}</td>
                            <td className="p-2">{s.nis}</td>
                            <td className="p-2">{s.name}</td>

                            {/* NILAI */}
                            <td className="p-2 w-24">
                                <input
                                    type="number"
                                    className="border rounded w-full px-2 py-1"
                                    value={s.grade || ""}
                                    onChange={(e) =>
                                        handleFieldChange(s.nis, "grade", e.target.value)
                                    }
                                    placeholder="Nilai"
                                />
                            </td>

                            {/* PREDIKAT */}
                            <td className="p-2 w-24">
                                <input
                                    type="text"
                                    className="border rounded w-full px-2 py-1 bg-gray-50"
                                    value={s.predicate || ""}
                                    onChange={(e) =>
                                        handleFieldChange(s.nis, "predicate", e.target.value.toUpperCase())
                                    }
                                    maxLength={1}
                                    placeholder="Predikat"
                                />
                            </td>

                            {/* DESKRIPSI */}
                            <td className="p-2">
                                <input
                                    type="text"
                                    className="border rounded w-full px-2 py-1"
                                    value={s.description || ""}
                                    onChange={(e) =>
                                        handleFieldChange(s.nis, "description", e.target.value)
                                    }
                                    placeholder="Deskripsi nilai"
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
