"use client";

import React, { Fragment, useEffect, useRef, useState } from "react";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { useRouter } from "next/navigation";

import FormElement from "@/components/customize/form-element";
import { showToast } from "@/components/customize/toast";
import { useLoadingStore } from "@/store";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Icon } from "@iconify/react";

import { useCmsUserSchool } from "@/provider/cms.school.provider";
import Curriculum from "@/app/api/curriculum";

const colSpanMap = {
    1: "col-span-12",
    2: "col-span-12 md:col-span-6",
    3: "col-span-12 md:col-span-4",
    4: "col-span-12 md:col-span-3",
};

const SyllabusForm = ({ mode = "create", initialData, syllabusId }) => {
    const router = useRouter();
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const { school } = useCmsUserSchool();

    //  A. INFORMASI UMUM
    const [generalForm, setGeneralForm] = useState({
        items: {
            subject: {
                type: "input",
                required: true,
                value: initialData?.subject || "",
                options: {
                    name: "subject",
                    label: "Mata Pelajaran",
                    placeholder: "Masukkan Mata Pelajaran"
                },
                col: 3,
            },
            class_grade: {
                type: "input",
                required: true,
                value: initialData?.class_grade || "",
                options: {
                    type: "number",
                    name: "class_grade",
                    label: "Kelas",
                    placeholder: "Masukkan Jenjang Kelas"
                },
                col: 3,
            },
            semester: {
                type: "input",
                required: true,
                value: initialData?.semester || "",
                options: {
                    name: "semester",
                    label: "Semester",
                    placeholder: "Ganjil/Genap"
                },
                col: 3,
            },
            phase: {
                type: "input",
                required: true,
                value: initialData?.phase || "",
                options: {
                    name: "phase",
                    label: "Fase",
                    placeholder: "Masukkan Fase"
                },
                col: 3,
            },
            academic_year: {
                type: "input",
                required: true,
                value: initialData?.academic_year || "",
                options: {
                    name: "academic_year",
                    label: "Tahun Pelajaran",
                    placeholder: "Masukkan Tahun Pelajaran"
                },
                col: 3,
            },
            weekly_hours: {
                type: "input",
                required: true,
                value: initialData?.weekly_hours || "",
                options: {
                    type: "number",
                    name: "weekly_hours",
                    label: "Alokasi Waktu (JP/Minggu)",
                    placeholder: "Masukkan Alokasi Waktu"
                },
                col: 3,
            },
        },
    });

    // B. CAPAIAN PEMBELAJARAN
    const [cpForm, setCpForm] = useState({
        items: {
            learning_outcome: {
                type: "textarea",
                required: true,
                value: initialData?.learning_outcome || "",
                options: {
                    name: "learning_outcome",
                    label: "Capaian Pembelajaran",
                    rows: 6,
                    placeholder: "Pada fase ini, peserta didik mampu...",
                },
                col: 1,
            },
        },
    });

    //  C. ELEMEN CP (ARRAY)
    const [elements, setElements] = useState(
        initialData?.elements || [{ name: "", description: "" }]
    );

    //  D. ATP (ARRAY)
    const [atp, setAtp] = useState(
        initialData?.learningObjectives || []
    );

    // E. SUMBER & GLOSARIUM
    const [resourceForm, setResourceForm] = useState({
        items: {
            learning_resources: {
                type: "textarea",
                required: true,
                value: initialData?.learning_resources || "",
                options: {
                    name: "learning_resources",
                    label: "Sumber Belajar",
                    rows: 4,
                },
                col: 1,
            },
            glossary: {
                type: "textarea",
                required: false,
                value: initialData?.glossary || "",
                options: {
                    name: "glossary",
                    label: "Glosarium",
                    rows: 3,
                },
                col: 1,
            },
        },
    });

    // FORM OPTIONS
    const inputOptions = {
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        setLoading,
    };

    const buildArrayInputOptions = (value, setValue, name) => ({
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors: {},
        setErrors: () => { },
        formData: {
            items: {
                [name]: {
                    value,
                    options: { name }
                }
            }
        },
        onFormDataChange: (updater) => {
            const next = updater({
                items: {
                    [name]: { value }
                }
            })
            setValue(next.items[name].value)
        }
    })


    const mapItems = (items) =>
        Object.fromEntries(
            Object.entries(items).map(([k, v]) => [k, v.value])
        );

    const updateElement = (i, key, value) => {
        const copy = [...elements];
        copy[i][key] = value;
        setElements(copy);
    };

    const updateAtp = (i, key, value) => {
        const copy = [...atp];
        copy[i][key] = value;
        setAtp(copy);
    };

    //  SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        setLoading(true);

        try {
            const syllabusData = {
                ...mapItems(generalForm.items),
                ...mapItems(cpForm.items),
                ...mapItems(resourceForm.items),
                elements,
                learningObjectives: atp,
            };

            const payload = {
                school_id: school.id, // ATAU dari context user
                class_grade: syllabusData.class_grade,
                academic_year: syllabusData.academic_year,
                syllabus_data: syllabusData,       // ✅ WAJIB
                version: initialData?.version || 1,
                is_active: true,
            };

            const response =
                mode === "create"
                    ? await Curriculum.syllabus.save(payload)
                    : await Curriculum.syllabus.update(syllabusId, payload);

            if (response?.success) {
                showToast("success", "Silabus berhasil disimpan", 1500);
                router.push("/cms/silabus");
            } else {
                showToast("error", response?.message || "Gagal menyimpan silabus");
            }
        } catch (err) {
            console.error(err);
            showToast("error", "Terjadi kesalahan server");
        } finally {
            setIsSubmitting(false);
            setLoading(false);
        }
    };

    const isEdit = Boolean(syllabusId);

    //  RENDER
    return (
        <Fragment>
            <Breadcrumbs>
                <BreadcrumbItem>Pages</BreadcrumbItem>
                <BreadcrumbItem>Silabus</BreadcrumbItem>
                <BreadcrumbItem>{isEdit ? "Edit Silabus" : "Tambah Silabus"}</BreadcrumbItem>
            </Breadcrumbs>

            <form onSubmit={handleSubmit} className="space-y-6">
                <Card className="mt-6">
                    <CardContent className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                        {/* LEFT - TITLE */}
                        <div className="pt-6">
                            <CardTitle>
                                {isEdit ? "Edit Silabus" : "Tambah Silabus"}
                            </CardTitle>

                            <CardDescription>
                                {isEdit ? "Perbarui data silabus sesuai kebutuhan" : "Lengkapi form untuk menambahkan silabus baru"}
                            </CardDescription>
                        </div>

                        {/* RIGHT - ACTION BUTTON */}
                        <div className="flex gap-3 justify-end pt-6">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.push("/cms/silabus")}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Menyimpan..." : "Simpan Silabus"}
                            </Button>
                        </div>

                    </CardContent>
                </Card>


                {/* A. INFORMASI UMUM */}
                <Card>
                    <CardHeader>
                        <CardTitle>Informasi Umum</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-12 gap-5">
                        {Object.entries(generalForm.items).map(([k, item]) => (
                            <div key={k} className={colSpanMap[item.col]}>
                                <FormElement.InputField
                                    element={item}
                                    inputOptions={{
                                        ...inputOptions,
                                        formData: generalForm,
                                        onFormDataChange: setGeneralForm,
                                    }}
                                />
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* B. Capaian Pembelajaran */}
                <Card>
                    <CardHeader>
                        <CardTitle>Capaian Pembelajaran</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <FormElement.TextAreaField
                            element={cpForm.items.learning_outcome}
                            inputOptions={{
                                ...inputOptions,
                                formData: cpForm,
                                onFormDataChange: setCpForm,
                            }}
                        />
                    </CardContent>
                </Card>

                {/* C. Elemen Capaian Pembelajaran */}
                <Card>
                    <CardHeader>
                        <CardTitle>Elemen Capaian Pembelajaran</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {elements.map((el, i) => (
                            <div key={i} className=" relative gap-4 border p-4 rounded">
                                {/* ❌ REMOVE */}
                                {elements.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setElements(elements.filter((_, idx) => idx !== i))
                                        }
                                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                                    >
                                        <X size={18} />
                                    </button>

                                )}
                                <div className="col-span-12 md:col-span-4">
                                    <FormElement.InputField
                                        element={{
                                            type: "input",
                                            required: true,
                                            value: el.name,
                                            options: {
                                                label: "Nama Elemen",
                                                name: `element_name_${i}`,   // ✅ WAJIB ADA
                                            },
                                            col: 2
                                        }}
                                        inputOptions={buildArrayInputOptions(
                                            el.name,
                                            (val) => updateElement(i, "name", val),
                                            `element_name_${i}`
                                        )}
                                    />

                                </div>
                                <div className="col-span-12 md:col-span-8">
                                    <FormElement.TextAreaField
                                        element={{
                                            type: "textarea",
                                            required: true,
                                            value: el.description,
                                            options: {
                                                label: "Deskripsi Elemen",
                                                name: `element_desc_${i}`,   // ✅ WAJIB ADA
                                                rows: 3
                                            },
                                        }}
                                        inputOptions={buildArrayInputOptions(
                                            el.description,
                                            (val) => updateElement(i, "description", val),
                                            `element_desc_${i}`
                                        )}
                                    />
                                </div>
                            </div>
                        ))}

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setElements([...elements, { name: "", description: "" }])}
                        >
                            + Tambah Elemen
                        </Button>
                    </CardContent>
                </Card>

                {/* D. Alur Tujuan Pembelajaran */}
                <Card>
                    <CardHeader>
                        <CardTitle>Alur Tujuan Pembelajaran</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {atp.map((tp, i) => (
                            <div key={i} className="relative grid grid-cols-12 gap-4 border p-4 rounded">
                                {/* ❌ REMOVE */}
                                {atp.length >= 1 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setAtp(atp.filter((_, idx) => idx !== i))
                                        }
                                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                                    >
                                        <X size={18} />
                                    </button>
                                )}
                                <div className="col-span-2">
                                    <FormElement.InputField
                                        element={{
                                            type: "input",
                                            value: tp.code || "",
                                            options: {
                                                label: "Kode TP",
                                                name: `tp_code_${i}`
                                            }
                                        }}
                                        inputOptions={buildArrayInputOptions(
                                            tp.code || "",
                                            (val) => updateAtp(i, "code", val),
                                            `tp_code_${i}`
                                        )}
                                    />
                                </div>
                                <div className="col-span-10">
                                    <FormElement.TextAreaField
                                        element={{
                                            type: "textarea",
                                            value: tp.objective || "",
                                            options: {
                                                label: "Tujuan Pembelajaran",
                                                name: `tp_objective_${i}`,
                                                rows: 2
                                            }
                                        }}
                                        inputOptions={buildArrayInputOptions(
                                            tp.objective || "",
                                            (val) => updateAtp(i, "objective", val),
                                            `tp_objective_${i}`
                                        )}
                                    />
                                </div>
                            </div>
                        ))}

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setAtp([...atp, {}])}
                        >
                            + Tambah Tujuan Pembelajaran
                        </Button>
                    </CardContent>
                </Card>

                {/* E. SUMBER */}
                <Card>
                    <CardHeader>
                        <CardTitle>Sumber & Glosarium</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormElement.TextAreaField
                            element={resourceForm.items.learning_resources}
                            inputOptions={{
                                ...inputOptions,
                                formData: resourceForm,
                                onFormDataChange: setResourceForm,
                            }}
                        />
                        <FormElement.TextAreaField
                            element={resourceForm.items.glossary}
                            inputOptions={{
                                ...inputOptions,
                                formData: resourceForm,
                                onFormDataChange: setResourceForm,
                            }}
                        />
                    </CardContent>
                </Card>
            </form>
        </Fragment>
    );
};

export default SyllabusForm;
