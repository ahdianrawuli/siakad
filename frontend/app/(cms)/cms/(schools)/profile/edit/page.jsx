"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCmsUserSchool } from "@/provider/cms.school.provider";
import { useLoadingStore } from "@/store";

import FormElement from "@/components/customize/form-element";
import { showToast } from "@/components/customize/toast";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import Schools from "@/app/api/schools";
import Masters from "@/app/api/masters";

const EditSchoolProfile = () => {
    const { school } = useCmsUserSchool();
    const router = useRouter();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const { isLoading, setLoading } = useLoadingStore();

    const inputRefs = useRef({});

    // --- Inisialisasi form utama ---
    const [formData, setFormData] = useState({
        items: {
            school_name: {
                type: "input",
                required: true,
                value: school?.school_name || "",
                options: {
                    type: "text",
                    name: "school_name",
                    label: "Nama Sekolah",
                    placeholder: "Masukkan nama sekolah",
                },
                col: 2

            },
            npsn: {
                type: "input",
                required: true,
                value: school?.npsn || "",
                options: {
                    type: "text",
                    name: "npsn",
                    label: "NPSN",
                    placeholder: "Masukkan NPSN",
                },
                col: 2

            },
            address: {
                type: "textarea",
                required: true,
                value: school?.address || "",
                options: {
                    name: "address",
                    label: "Alamat",
                    placeholder: "Masukkan Alamat Lengkap",
                    rows: 4,
                },
                col: 1

            },
            province: {
                type: "select",
                selectOptions: [],
                required: true,
                value: school?.province || 0,
                options: {
                    name: "province",
                    label: "Provinsi",
                    placeholder: "Pilih Provinsi",
                },
                col: 2

            },
            city: {
                type: "select",
                selectOptions: [],
                required: true,
                value: school?.city || 0,
                options: {
                    name: "city",
                    label: "Kabupaten / Kota",
                    placeholder: "Pilih Kabupaten / Kota",
                },
                col: 2

            },
            district: {
                type: "select",
                selectOptions: [],
                required: true,
                value: school?.district || 0,
                options: {
                    name: "district",
                    label: "Kecamatan",
                    placeholder: "Pilih Kecamatan",
                },
                col: 3

            },
            village: {
                type: "select",
                selectOptions: [],
                required: true,
                value: school?.village || 0,
                options: {
                    name: "village",
                    label: "Kelurahan / Desa",
                    placeholder: "Pilih Kelurahan / Desa",
                },
                col: 3

            },
            postal_code: {
                type: "input",
                required: true,
                value: school?.postal_code || "",
                options: {
                    type: "number",
                    name: "postal_code",
                    label: "Kode POS",
                    placeholder: "Masukkan Kode POS",
                },
                col: 3

            },
            email: {
                type: "input",
                required: false,
                value: school?.email || "",
                options: {
                    type: "email",
                    name: "email",
                    label: "Email",
                    placeholder: "Masukkan email sekolah",
                },
                col: 1

            },
            phone_primary: {
                type: "input",
                required: false,
                value: school?.phone_primary || "",
                options: {
                    type: "text",
                    name: "phone_primary",
                    label: "Nomor Telepon Utama",
                    placeholder: "Masukkan nomor telepon sekolah",
                },
                col: 2

            },
            phone_secondary: {
                type: "input",
                required: false,
                value: school?.phone_secondary || "",
                options: {
                    type: "text",
                    name: "phone_secondary",
                    label: "Nomor Telepon Cadangan",
                    placeholder: "Masukkan nomor telepon sekolah",
                },
                col: 2

            },
        },
    });

    const getVillages = async (districtId) => {
        try {
            const response = await Masters.region.village.byDistrictId(districtId);
            return response.data.map((v) => ({
                label: v.name,
                value: v.id,
            }));
        } catch (error) {
            console.error(error);
        }
    };

    const getDistricts = async (cityId) => {
        try {
            const response = await Masters.region.district.byCityId(cityId);
            const districts = response.data.map((d) => ({
                label: d.name,
                value: d.id,
            }));

            return districts;
        } catch (error) {
            console.error(error);
        }
    };

    const getCities = async (provId) => {
        try {
            const response = await Masters.region.city.byProvinceId(provId);
            const cities = response.data.map((c) => ({
                label: c.name,
                value: c.id,
            }));

            return cities;
        } catch (error) {
            console.error(error);
        }
    };


    const getProvincies = async () => {
        try {
            const response = await Masters.region.province.lists({ page: 1, limit: 50 });
            if (response.success) {
                const prov = response.data.item.map((p) => ({
                    label: p.name,
                    value: p.id,
                }));

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        province: {
                            ...prev.items.province,
                            selectOptions: prov,
                            ajax: {
                                target: 'city',
                                func: getCities
                            }
                        },
                    }
                }));

            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getProvincies();
    }, [])

    useEffect(() => {
        if (school) {
            const fetchLocationData = async () => {

                const listsCities = await getCities(school?.province || 0);
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        city: {
                            ...prev.items.city,
                            selectOptions: listsCities,
                        },
                    }
                }));

                const listsDistrict = await getDistricts(school?.city || 0);
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        district: {
                            ...prev.items.district,
                            selectOptions: listsDistrict,
                        },
                    }
                }));

                const listVillage = await getVillages(school?.district || 0)
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        village: {
                            ...prev.items.village,
                            selectOptions: listVillage,
                        },
                    }
                }));

            };

            fetchLocationData()
        }
    }, [school])

    const inputOptions = {
        formData: formData,
        inputRefs: inputRefs,
        useState: useState,
        useEffect: useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange: setFormData,
        setLoading,
    };

    const selectOptions = {
        formData: formData,
        inputRefs: inputRefs,
        useEffect: useEffect,
        isSubmitting: isSubmitting && false,
        errors: errors,
        setErrors: setErrors,
        onFormDataChange: setFormData,
        setLoading: setLoading
    }

    // --- Submit Handler ---
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;
        setIsSubmitting(true);
        setLoading(true);

        try {
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);
            setErrors(validation.errors);

            if (!validation.isValid) {
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => setLoading(false), 1500);
                return;
            }

            const payload = Object.fromEntries(
                Object.entries(formData.items).map(([key, item]) => [key, item.value])
            );

            const response = await Schools.update(school.id, payload);

            if (response?.success) {
                showToast("success", "Berhasil memperbaharui profil sekolah", 1500);
                setTimeout(() => {
                    setLoading(false);
                    router.push("/cms/profile");
                }, 1500);
            } else {
                showToast("error", response?.message || "Gagal memperbaharui profil sekolah");
                setLoading(false);
            }
        } catch (error) {
            console.error("Error during form submission:", error);
            showToast("error", "Terjadi kesalahan pada server. Silakan coba lagi.");
            setLoading(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!school) return null;

    const colSpanMap = {
        1: "col-span-12",
        2: "col-span-12 md:col-span-6",
        3: "col-span-12 md:col-span-4",
        4: "col-span-12 md:col-span-3",
        6: "col-span-12 md:col-span-2",
        12: "col-span-12 md:col-span-1"
    };

    return (
        <Card>
            <CardHeader className="flex-row justify-between items-center mb-3 border-none">
                <CardTitle className="text-lg font-medium flex items-center gap-2">
                    <Icon icon="heroicons:pencil-square" className="w-5 h-5 text-primary" />
                    Edit Profil Sekolah
                </CardTitle>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-5">
                    {Object.entries(formData.items).map(([key, item]) => {
                        const colClass = colSpanMap[item.col] || "col-span-12";

                        if (item.type === "input") {
                            return (
                                <div key={key} className={colClass}>
                                    <FormElement.InputField
                                        element={formData.items[key]}
                                        inputOptions={inputOptions}
                                        isUpdate={true}
                                    />
                                </div>
                            );
                        } else if (item.type === "select") {
                            return (
                                <div key={key} className={colClass}>
                                    <FormElement.SelectField
                                        element={formData.items[key]}
                                        dataOptions={item.selectOptions}
                                        selectOptions={selectOptions}
                                    />
                                </div>
                            );
                        } else if (item.type === "textarea") {
                            return (
                                <div key={key} className="col-span-12">
                                    <FormElement.TextAreaField
                                        element={formData.items[key]}
                                        inputOptions={inputOptions}
                                    />
                                </div>
                            );
                        }
                    })}

                    <div className="col-span-12 flex justify-end gap-3 pt-4 border-t">
                        <Button type="button" variant="outline" onClick={() => router.push("/cms/profile")}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};

export default EditSchoolProfile;
