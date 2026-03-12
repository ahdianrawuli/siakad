"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import FormElement from "@/components/customize/form-element";
import { useRouter } from "next/navigation";
import { isAllEmpty, ucwords } from "@/lib/utils";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";

import {
    FormModal
} from "@/components/customize/form-modal"
import CreateFormData from "../../components/form-data/form-data-edit";
import { useLoadingStore } from "@/store";
import { showToast } from "@/components/customize/toast";

import Schools from "@/app/api/schools";
import Students from "@/app/api/students";
import Masters from "@/app/api/masters";

import { useCmsUserSchool } from "@/provider/cms.school.provider";

export default function EditPageRegistrationStudent() {
    const registrationPathMapRef = useRef({});
    const testLocationMapRef = useRef({});
    const schoolIdRef = useRef("");
    const { id } = useParams();
    const [formData, setFormData] = useState(() => CreateFormData());
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const [isRestored, setIsRestored] = useState(false);
    const { school } = useCmsUserSchool();
    const { setLoading } = useLoadingStore();
    const router = useRouter();

    const fetchStudentRegistrationDetail = async () => {
        try {
            setLoading(true);
            const response = await Students.detail(id);

            if (response?.success) {
                const restoredFormData = CreateFormData(response.data);
                setFormData(restoredFormData);
                setIsRestored(true);
            } else {
                showToast("error", "Gagal memuat data santri");
            }
        } catch (err) {
            console.error(err);
            showToast("error", "Terjadi kesalahan saat memuat data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchStudentRegistrationDetail();
    }, [id]);

    const checkSchoolPpdb = async (school_id) => {
        setLoading(true)
        try {
            schoolIdRef.current = school_id
            const response = await Schools.ppdb.detail.bySchoolId(school_id)

            if (!response.success || !response.data) return;

            setFormData((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    ppdb_id: {
                        ...prev.items.ppdb_id,
                        value: response.data.id || prev.items.ppdb_id.value
                    },
                    entry_year: {
                        ...prev.items.entry_year,
                        value:
                            response.data.academic_year ||
                            prev.items.entry_year.value
                    }
                }
            }));

            const responseRegistrationPath = await Schools.registration.path.listsInternal(response?.data?.school_id)

            if (responseRegistrationPath.success) {
                const registrationPath = responseRegistrationPath?.data

                let registrationPathOptions = registrationPath.map((registration_path) => ({
                    label: registration_path?.name,
                    value: registration_path?.id
                }))

                const registrationPathMap = registrationPath.reduce((acc, registration_path) => {
                    acc[registration_path.id] = ({
                        value: registration_path?.name
                    });

                    return acc;
                }, {});

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        registration_path: {
                            ...prev.items.registration_path,
                            selectOptions: registrationPathOptions,
                            onChangeFunction: {
                                func: selectRegistrationPath
                            },
                        },
                    }
                }));

                registrationPathMapRef.current = registrationPathMap;
                setLoading(false)
            }

        } catch (error) {
            console.error('Error check School PPDB : ', error)
        }
    }

    const selectRegistrationPath = async (value) => {
        try {
            const registrationPathSelected = registrationPathMapRef.current[value]
            const selectedSchoolId = schoolIdRef.current;
            let currentTestLocations = testLocationMapRef.current[selectedSchoolId];
            const isReguler = /regul(er|ar)/i.test(registrationPathSelected?.value || "");
            if (!isReguler) {
                currentTestLocations = currentTestLocations.filter(
                    (item) => item?.label?.toLowerCase() !== "online"
                );
            }

            setFormData((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    test_location: {
                        ...prev.items.test_location,
                        selectOptions: currentTestLocations,
                    },
                }
            }));
        } catch (error) {
            console.error('Error Select Registration Path : ', error)
        }
    }

    const chooseTestLocation = async () => {
        try {
            const foundationId = process.env.NEXT_PUBLIC_FOUNDATION_UUID;
            const response = await Schools.lists.byFoundation(foundationId);

            if (!response.success) return;

            const schoolData = response.data.item.find(
                s => s.id === (formData.items.school_id?.value || school?.id)
            );

            if (!schoolData?.available_test_location) return;

            const locations = schoolData.available_test_location.map(loc => ({
                label: loc,
                value: loc
            }));

            testLocationMapRef.current[schoolData.id] = locations;

            setFormData(prev => ({
                ...prev,
                items: {
                    ...prev.items,
                    test_location: {
                        ...prev.items.test_location,
                        selectOptions: locations
                    }
                }
            }));

        } catch (err) {
            console.error("Error load test location (edit):", err);
        }
    };


    const getProvinsies = async () => {
        try {
            const response = await Masters.region.province.lists({
                page: 1,
                limit: 50
            })

            if (response.success) {
                let provinsies = response?.data?.item.map((provinsi) => ({
                    label: provinsi.name,
                    value: provinsi.id
                }));

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        province: {
                            ...prev.items.province,
                            selectOptions: provinsies,
                            ajax: {
                                target: 'city',
                                func: getCities
                            }
                        },
                        father_province: {
                            ...prev.items.father_province,
                            selectOptions: provinsies,
                            ajax: {
                                target: 'father_city',
                                func: getCities
                            }
                        },
                        mother_province: {
                            ...prev.items.mother_province,
                            selectOptions: provinsies,
                            ajax: {
                                target: 'mother_city',
                                func: getCities
                            }
                        },
                        wali_province: {
                            ...prev.items.wali_province,
                            selectOptions: provinsies,
                            ajax: {
                                target: 'wali_city',
                                func: getCities
                            }
                        },
                    }
                }));
            }
        } catch (error) {
            console.error(error)
        }
    }

    const getCities = async (provId) => {
        try {
            const response = await Masters.region.city.byProvinceId(provId)

            let cities = response.data.map((city) => ({
                label: city.name,
                value: city.id
            }));

            setFormData((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    city: {
                        ...prev.items.city,
                        ajax: {
                            target: 'district',
                            func: getDistricts
                        }
                    },
                    father_city: {
                        ...prev.items.father_city,
                        ajax: {
                            target: 'father_district',
                            func: getDistricts
                        }
                    },
                    mother_city: {
                        ...prev.items.mother_city,
                        ajax: {
                            target: 'mother_district',
                            func: getDistricts
                        }
                    },
                    wali_city: {
                        ...prev.items.wali_city,
                        ajax: {
                            target: 'wali_district',
                            func: getDistricts
                        }
                    },
                }
            }));

            return cities
        } catch (error) {
            console.error(error)
        }
    }

    const getDistricts = async (cityId) => {
        try {
            const response = await Masters.region.district.byCityId(cityId)

            let districts = response.data.map((district) => ({
                label: district.name,
                value: district.id
            }));

            setFormData((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    district: {
                        ...prev.items.district,
                        ajax: {
                            target: 'village',
                            func: getVillages
                        }
                    },
                    father_district: {
                        ...prev.items.father_district,
                        ajax: {
                            target: 'father_village',
                            func: getVillages
                        }
                    },
                    mother_district: {
                        ...prev.items.mother_district,
                        ajax: {
                            target: 'mother_village',
                            func: getVillages
                        }
                    },
                    wali_district: {
                        ...prev.items.wali_district,
                        ajax: {
                            target: 'wali_village',
                            func: getVillages
                        }
                    }
                }
            }));

            return districts
        } catch (error) {
            console.error(error)
        }
    }

    const getVillages = async (districtId) => {
        try {
            const response = await Masters.region.village.byDistrictId(districtId)

            let villages = response.data.map((village) => ({
                label: village.name,
                value: village.id
            }));

            return villages
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        if (isRestored) {
            getProvinsies();
        }
    }, [isRestored]);

    useEffect(() => {
        if (!isRestored) return;

        const schoolId =
            formData.items.school_id?.value || school?.id;

        if (!schoolId) return;

        schoolIdRef.current = schoolId;

        checkSchoolPpdb(schoolId);
        chooseTestLocation();

        const restoreRegion = async () => {
            const provinceId = formData.items.province?.value;
            const cityId = formData.items.city?.value;
            const districtId = formData.items.district?.value;

            if (provinceId) {
                const cities = await getCities(provinceId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        city: {
                            ...prev.items.city,
                            selectOptions: cities
                        }
                    }
                }));
            }

            if (cityId) {
                const districts = await getDistricts(cityId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        district: {
                            ...prev.items.district,
                            selectOptions: districts
                        }
                    }
                }));
            }

            if (districtId) {
                const villages = await getVillages(districtId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        village: {
                            ...prev.items.village,
                            selectOptions: villages
                        }
                    }
                }));
            }

            const fatherProvinceId = formData.items.father_province?.value;
            const fatherCityId = formData.items.father_city?.value;
            const fatherDistrictId = formData.items.father_district?.value;

            if (fatherProvinceId) {
                const cities = await getCities(fatherProvinceId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        father_city: {
                            ...prev.items.father_city,
                            selectOptions: cities
                        }
                    }
                }));
            }

            if (fatherCityId) {
                const districts = await getDistricts(fatherCityId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        father_district: {
                            ...prev.items.father_district,
                            selectOptions: districts
                        }
                    }
                }));
            }

            if (fatherDistrictId) {
                const villages = await getVillages(fatherDistrictId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        father_village: {
                            ...prev.items.father_village,
                            selectOptions: villages
                        }
                    }
                }));
            }

            const motherProvinceId = formData.items.mother_province?.value;
            const motherCityId = formData.items.mother_city?.value;
            const motherDistrictId = formData.items.mother_district?.value;

            if (motherProvinceId) {
                const cities = await getCities(motherProvinceId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        mother_city: {
                            ...prev.items.mother_city,
                            selectOptions: cities
                        }
                    }
                }));
            }

            if (motherCityId) {
                const districts = await getDistricts(motherCityId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        mother_district: {
                            ...prev.items.mother_district,
                            selectOptions: districts
                        }
                    }
                }));
            }

            if (motherDistrictId) {
                const villages = await getVillages(motherDistrictId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        mother_village: {
                            ...prev.items.mother_village,
                            selectOptions: villages
                        }
                    }
                }));
            }

            const waliProvinceId = formData.items.wali_province?.value;
            const waliCityId = formData.items.wali_city?.value;
            const waliDistrictId = formData.items.wali_district?.value;

            if (waliProvinceId) {
                const cities = await getCities(waliProvinceId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        wali_city: {
                            ...prev.items.wali_city,
                            selectOptions: cities
                        }
                    }
                }));
            }

            if (waliCityId) {
                const districts = await getDistricts(waliCityId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        wali_district: {
                            ...prev.items.wali_district,
                            selectOptions: districts
                        }
                    }
                }));
            }

            if (waliDistrictId) {
                const villages = await getVillages(waliDistrictId);
                setFormData(prev => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        wali_village: {
                            ...prev.items.wali_village,
                            selectOptions: villages
                        }
                    }
                }));
            }
        };

        restoreRegion();
    }, [isRestored]);

    const isVarParams = {
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    const convertValidationErrors = (errorsObj) => {
        return Object.entries(errorsObj).map(([key, value]) => {

            let label = key;

            label = label.replace(/^father_/, "");
            label = label.replace(/^mother_/, "");
            label = label.replace(/^wali_/, "");

            label = label
                .split("_")
                .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ");

            let suffix = "";
            if (key.startsWith("father_")) suffix = "Ayah";
            else if (key.startsWith("mother_")) suffix = "Ibu";
            else if (key.startsWith("wali_")) suffix = "Wali";
            else suffix = 'Santri';

            return `${suffix && `${suffix}: `}${value}`;
        });
    }

    const handleSubmit = async (e) => {
        setLoading(true)
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            const fieldErrors = convertValidationErrors(validation?.errors)
            setErrors(validation.errors)

            if (!validation.isValid) {
                showToast("error", {
                    title: "Masih ada kolom yang wajib diisi",
                    messages: fieldErrors
                }, 2000);

                setTimeout(() => {
                    setLoading(false)
                }, 2000)

                return;
            }

            const studentKeys = ["entry_year", "ppdb_id", "religion", "school_id", "registration_path", "test_location", "source", "name", "gender", "place_of_birth", "date_of_birth", "address", "province", "city", "district", "village", "postal_code", "birth_order", "number_of_siblings", "siblings_in_school", "siblings_name", "siblings_level", "school_origin", "school_origin_npsn", "nisn", "no_kk", "nik", "phone_number"];
            const fatherKeys = ["father_id", "father_name", "father_education", "father_nik", "father_gender", "father_phone_number", "father_email", "father_place_of_birth", "father_date_of_birth", "father_address", "father_province", "father_city", "father_district", "father_village", "father_postal_code", "father_job", "father_income_per_month"];
            const motherKeys = ["mother_id", "mother_name", "mother_education", "mother_nik", "mother_gender", "mother_phone_number", "mother_email", "mother_place_of_birth", "mother_date_of_birth", "mother_address", "mother_province", "mother_city", "mother_district", "mother_village", "mother_postal_code", "mother_job", "mother_income_per_month"];
            const waliKeys = ["wali_id", "wali_name", "wali_education", "wali_nik", "wali_gender", "wali_phone_number", "wali_email", "wali_place_of_birth", "wali_date_of_birth", "wali_address", "wali_province", "wali_city", "wali_district", "wali_village", "wali_postal_code", "wali_job", "wali_income_per_month"];

            const studentData = studentKeys.reduce((acc, key) => {
                acc[key] = formData.items[key]?.value;
                return acc;
            }, {});

            if (studentData?.siblings_in_school === "YA")
                studentData.sibling_student = [{
                    name: studentData?.siblings_name || "",
                    level: parseInt(studentData?.siblings_level) || 0
                }]

            studentData.birth_order = parseInt(studentData.birth_order)
            studentData.number_of_siblings = parseInt(studentData.number_of_siblings)
            studentData.photo = null

            delete studentData?.siblings_in_school;
            delete studentData?.siblings_name;
            delete studentData?.siblings_level;

            const fatherData = fatherKeys.reduce((acc, key) => {
                acc[key.replace("father_", "")] = formData.items[key]?.value;
                return acc;
            }, {});
            fatherData.relationship = 'FATHER'
            fatherData.is_guardian = true
            fatherData.phone_number_sec = ""

            const motherData = motherKeys.reduce((acc, key) => {
                acc[key.replace("mother_", "")] = formData.items[key]?.value;
                return acc;
            }, {});
            motherData.is_guardian = false
            motherData.phone_number_sec = ""

            const waliData = waliKeys.reduce((acc, key) => {
                acc[key.replace("wali_", "")] = formData.items[key]?.value;
                return acc;
            }, {});
            waliData.is_guardian = false
            waliData.phone_number_sec = ""

            const payload = {
                school_id: school.id,
                ...studentData,
                guardian_info: [
                    fatherData,
                    ...(isAllEmpty(motherData) ? [] : [{ ...motherData, relationship: "MOTHER" }]),
                    ...(isAllEmpty(waliData) ? [] : [{ ...waliData, relationship: "OTHER" }])
                ]
            }

            const response = await Students.registration.update.student(id, payload);

            if (response.success === true) {
                sessionStorage.removeItem("studentForm");

                showToast("success", "Berhasil memperbarui data calon santri");

                setTimeout(() => {
                    router.push("/cms/registrasi");
                }, 500);

            } else {
                const failedForm = {}

                const fieldErrorsMap = {
                    0: 'father',
                    1: 'mother',
                    2: 'wali'
                }
                const guardianErrorsMap = {
                    0: 'ayah',
                    1: 'ibu',
                    2: 'wali',
                }

                const fieldMaps = {
                    'gender': 'Jenis Kelamin',
                    'job': 'Pekerjaan',
                    'income_per_month': 'Penghasilan (Bulanan)',
                    'education': 'Pendidikan',
                    'province': 'Provinsi',
                    'city': 'Kabupaten / Kota',
                    'district': 'Kecamatan',
                    'village': 'Kelurahan'
                }

                const fieldErrors = []
                response?.data.forEach(err => {
                    const index = err.path[1];
                    const seg = guardianErrorsMap[index];
                    const key = `${fieldErrorsMap[index]}_${err?.path[2]}`

                    let field = '';
                    if (err?.validation && err?.validation === 'email') {
                        fieldErrors.push(`Format Email ${ucwords(seg)} Salah`)
                        field = 'Format Email salah';
                        setTimeout(() => {
                            setLoading(false)
                        }, 1500)
                    } else if ((err?.received && err.received === 'undefined') || (err?.code && (err?.code === 'invalid_type' || err?.code === 'invalid_enum_value'))) {
                        fieldErrors.push(`${fieldMaps[err?.path[2]]} ${ucwords(seg)} wajib diisi`)
                        field = `${key} wajib diisi`
                        setTimeout(() => {
                            setLoading(false)
                        }, 1500)
                    }

                    failedForm[key] = field;
                });

                const revalidation = {
                    isValid: false,
                    errors: failedForm
                }

                setErrors(revalidation?.errors)
                showToast("error", {
                    title: "Data tidak valid, mohon koreksi field berikut:",
                    messages: fieldErrors
                }, 2000);

                setTimeout(() => {
                    setLoading(false)
                }, 2000)
                return;
            }
        } catch (error) {
            console.error(error);
            showToast("error", "Terjadi kesalahan saat menyimpan data");
        }
    };

    return <>
        <Breadcrumbs>
            <BreadcrumbItem>Pages</BreadcrumbItem>
            <BreadcrumbItem>Registrasi</BreadcrumbItem>
            <BreadcrumbItem>Edit Data Santri</BreadcrumbItem>
        </Breadcrumbs>

        <div className="flex flex-col mt-6">
            <div className="rounded-md bg-card text-card-foreground shadow-sm">
                <div className="relative flex items-center py-6 px-4 border-b-4 border-gray-600 mb-4
    after:content-[''] after:absolute after:left-0 after:right-0 
    after:bottom-[-6px] after:border-b after:border-gray-500"
                >
                    {/* LEFT BUTTON */}
                    <Button
                        className="text-default-600 h-9 text-xs font-medium"
                        variant="outline"
                        color="secondary"
                        onClick={() => router.push("/cms/registrasi")}
                    >
                        <Icon icon="fa7-solid:arrow-left" className="w-4 h-4 mr-2" />
                        Kembali ke Halaman Registrasi
                    </Button>

                    {/* CENTER TITLE */}
                    <div className="absolute left-1/2 -translate-x-1/2">
                        <h1 className="text-base md:text-2xl font-bold">
                            Edit Data Calon Santri
                        </h1>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {isRestored && <FormModal
                        formData={formData}
                        isVarParams={isVarParams}
                        isRestored={isRestored}
                    />}
                </form>
            </div>
        </div>

    </>
}