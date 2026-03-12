"use client";
import React, { useEffect, useState, useRef } from "react";

import { useLoadingStore } from "@/store";
import { isAllEmpty, ucwords } from "@/lib/utils";

import {
    FormModal
} from "@/components/customize/form-modal"

import FormElement from "@/components/customize/form-element";
import { showToast } from "@/components/customize/toast";
import CreateFormData from "./components/form-data";
import ThanksModal from "./components/modal/success"

import Masters from "@api/masters";
import Students from "@api/students";
import Schools from "@api/schools"

const RegisterPage = () => {
    const registrationPathMapRef = useRef({});
    const testLocationMapRef = useRef({});
    const schoolIdRef = useRef("");
    const { setLoading } = useLoadingStore();
    const [formData, setFormData] = useState(() => CreateFormData());
    const [isRestored, setIsRestored] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const [activeIndex, setActiveIndex] = useState(1);
    const [isOpen, setIsOpen] = useState(false)
    const [disableNext, setDisableNext] = useState(false)

    const isVarParams = {
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    const requiredKeys = new Set([
        "district",
        "father_district",
        "mother_district",
    ]);

    useEffect(() => {
        const savedFormValues = sessionStorage.getItem("studentForm");
        if (savedFormValues) {
            const formValues = JSON.parse(savedFormValues);
            const isWithWali = Array.isArray(formValues?.with_wali?.value) && formValues?.with_wali?.value.includes("yes")
            checkIsWithWali(isWithWali);

            if (isWithWali) {
                requiredKeys.add("wali_district");
            }

            setFormData(prev => {
                const newItems = { ...prev.items };

                Object.keys(formValues).forEach(key => {
                    if (!newItems[key]) return;

                    let merged = {
                        ...newItems[key],
                        ...formValues[key],
                    };

                    if (ajaxMapping[key]) {
                        merged.ajax = ajaxMapping[key];
                    }

                    if (requiredKeys.has(key)) {
                        merged.required = true;
                    }

                    newItems[key] = merged;
                });

                return {
                    ...prev,
                    items: newItems,
                };
            });

            if (formValues?.siblings_in_school?.value === "TIDAK") {
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        siblings_name: {
                            ...prev.items.siblings_name,
                            required: false,
                            value: "",
                            options: {
                                ...prev.items.siblings_name.options,
                                type: 'hidden'
                            }
                        },
                        siblings_level: {
                            ...prev.items.siblings_level,
                            required: false,
                            value: "",
                            options: {
                                ...prev.items.siblings_level.options,
                                type: 'hidden'
                            }
                        }
                    }
                }));
            }
        }

        setIsRestored(true);
    }, []);

    useEffect(() => {
        if (!isRestored) return;

        const formValues = {};
        Object.keys(formData.items).forEach((key) => {
            const items = formData.items[key];
            formValues[key] = {
                value: items?.value ?? "",
                ...(items?.selectOptions ? { selectOptions: items.selectOptions } : {}),
            }
        });

        const values = {};
        Object.keys(formData.items).forEach((key) => {
            values[key] = formData.items[key]?.value ?? "";
        });

        sessionStorage.setItem("studentForm", JSON.stringify(formValues));
    }, [formData, isRestored]);

    const getSchoolListsByFoundation = async () => {
        try {
            const foundationId = process.env.NEXT_PUBLIC_FOUNDATION_UUID

            const response = await Schools.lists.byFoundation(foundationId)

            if (response.success) {
                let schools = response?.data?.item.map((school) => ({
                    label: school?.school_name,
                    value: school.id
                }))

                const testLocationMap = response?.data?.item.reduce((acc, schoolData) => {
                    if (schoolData?.available_test_location != null) {
                        acc[schoolData.id] = schoolData.available_test_location.map((loc) => ({
                            label: loc,
                            value: loc
                        }));
                    }
                    return acc;
                }, {});

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        school_id: {
                            ...prev.items.school_id,
                            selectOptions: schools,
                            onChangeFunction: {
                                func: checkSchoolPpdb
                            },
                            ajax: [
                                {
                                    target: 'test_location',
                                    func: chooseTestLocation
                                }
                            ]
                        },
                    }
                }));

                testLocationMapRef.current = testLocationMap;
            }
        } catch (error) {
            console.error('Error Get School Lists By Foundation : ', error)
        }
    }

    useEffect(() => {
        getSchoolListsByFoundation();

        setFormData((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                siblings_in_school: {
                    ...prev.items.siblings_in_school,
                    onChangeFunction: {
                        func: checkSiblingInSchool
                    },
                },
            }
        }));
        setFormData((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                with_wali: {
                    ...prev.items.with_wali,
                    onCheckFunction: {
                        func: checkIsWithWali
                    },
                },
            }
        }));
    }, [])

    const checkSiblingInSchool = (value) => {
        try {
            if (value === 'TIDAK') {
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        siblings_name: {
                            ...prev.items.siblings_name,
                            required: false,
                            value: "",
                            options: {
                                ...prev.items.siblings_name.options,
                                type: 'hidden'
                            }
                        },
                        siblings_level: {
                            ...prev.items.siblings_level,
                            required: false,
                            value: "",
                            options: {
                                ...prev.items.siblings_level.options,
                                type: 'hidden'
                            }
                        }
                    }
                }));
            } else if (value === 'YA') {
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        siblings_name: {
                            ...prev.items.siblings_name,
                            required: true,
                            options: {
                                ...prev.items.siblings_name.options,
                                type: 'text'
                            }
                        },
                        siblings_level: {
                            ...prev.items.siblings_level,
                            required: true,
                            options: {
                                ...prev.items.siblings_level.options,
                                type: 'text'
                            }
                        }
                    }
                }));
            }
        } catch (error) {
            console.error('Error Check Sibling In School : ', error)
        }
    }

    const checkIsWithWali = (value) => {
        try {
            const fields = ["wali_name", "wali_education", "wali_nik", "wali_gender", "wali_phone_number", "wali_email", "wali_place_of_birth", "wali_date_of_birth", "wali_address", "wali_province", "wali_city", "wali_district", "wali_village", "wali_postal_code", "wali_job", "wali_income_per_month"];

            setFormData((prev) => {
                const updatedItems = { ...prev.items };

                fields.forEach((f) => {
                    updatedItems[f] = {
                        ...prev.items[f],
                        required: value,
                        visibility: value,
                        value: ""
                    };
                });

                return {
                    ...prev,
                    items: updatedItems,
                };
            });
        } catch (error) {
            console.error('Error Check Is With Wali : ', error)
        }
    }

    const checkSchoolPpdb = async (school_id) => {
        setLoading(true)
        try {
            schoolIdRef.current = school_id
            const response = await Schools.ppdb.detail.bySchoolId(school_id)

            console.log('RESPONSE CHECK SCHOOL PPDB : ', response)

            if (response.success) {
                if (response.data?.in_period && response.data?.status === 'ACTIVE') {
                    setDisableNext(false)
                    setFormData((prev) => ({
                        ...prev,
                        items: {
                            ...prev.items,
                            ppdb_id: {
                                ...prev.items.ppdb_id,
                                value: response.data.id
                            },
                            ppdb_period_id: {
                                ...prev.items.ppdb_period_id,
                                value: response.data.in_period?.id
                            },
                            entry_year: {
                                ...prev.items.entry_year,
                                value: response.data.academic_year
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
                    }
                } else {
                    setDisableNext(true)
                    showToast('error', 'Tidak ada periode pendaftaran yang aktif saat ini', 1500)
                    setTimeout(() => {
                        setLoading(false)
                    }, 1500)
                }
            } else {
                setDisableNext(true)
                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        ppdb_id: {
                            ...prev.items.ppdb_id,
                            value: ""
                        },
                        entry_year: {
                            ...prev.items.entry_year,
                            value: ""
                        }
                    }
                }));
                showToast('error', 'Tidak ada periode pendaftaran yang aktif saat ini', 1500)
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }
        } catch (error) {
            console.error('Error Scheck Shool PPDB : ', error)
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

    const chooseTestLocation = async (school_id) => {
        try {
            return testLocationMapRef.current[school_id]
        } catch (error) {
            console.error('Error Choose Test Location : ', error)
        }
    }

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

    const ajaxMapping = {
        province: { target: "city", func: getCities },
        city: { target: "district", func: getDistricts },
        district: { target: "village", func: getVillages },

        father_province: { target: "father_city", func: getCities },
        father_city: { target: "father_district", func: getDistricts },
        father_district: { target: "father_village", func: getVillages },

        mother_province: { target: "mother_city", func: getCities },
        mother_city: { target: "mother_district", func: getDistricts },
        mother_district: { target: "mother_village", func: getVillages },

        wali_province: { target: "wali_city", func: getCities },
        wali_city: { target: "wali_district", func: getDistricts },
        wali_district: { target: "wali_village", func: getVillages }
    };

    useEffect(() => {
        getProvinsies();
    }, []);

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

    const confirmRegistration = async (e) => {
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

            setIsOpen(true);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    }

    const handleSubmit = async () => {
        // setLoading(true)
        try {
            const studentKeys = ["entry_year", "ppdb_id", "ppdb_period_id", "religion", "school_id", "registration_path", "test_location", "source", "name", "gender", "place_of_birth", "date_of_birth", "address", "province", "city", "district", "village", "postal_code", "birth_order", "number_of_siblings", "siblings_in_school", "siblings_name", "siblings_level", "school_origin", "school_origin_npsn", "nisn", "no_kk", "nik", "phone_number"];
            const fatherKeys = ["father_name", "father_education", "father_nik", "father_gender", "father_phone_number", "father_email", "father_place_of_birth", "father_date_of_birth", "father_address", "father_province", "father_city", "father_district", "father_village", "father_postal_code", "father_job", "father_income_per_month"];
            const motherKeys = ["mother_name", "mother_education", "mother_nik", "mother_gender", "mother_phone_number", "mother_email", "mother_place_of_birth", "mother_date_of_birth", "mother_address", "mother_province", "mother_city", "mother_district", "mother_village", "mother_postal_code", "mother_job", "mother_income_per_month"];
            const waliKeys = ["wali_name", "wali_education", "wali_nik", "wali_gender", "wali_phone_number", "wali_email", "wali_place_of_birth", "wali_date_of_birth", "wali_address", "wali_province", "wali_city", "wali_district", "wali_village", "wali_postal_code", "wali_job", "wali_income_per_month"];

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

            const registerData = {
                school_id: studentKeys.school_id,
                ...studentData,
                guardian_info: [
                    fatherData,
                    ...(isAllEmpty(motherData) ? [] : [{ ...motherData, relationship: "MOTHER" }]),
                    ...(isAllEmpty(waliData) ? [] : [{ ...waliData, relationship: "OTHER" }])
                ]
            }

            const registration = await Students.register(registerData)

            if (registration.success === true) {
                sessionStorage.removeItem("studentForm");
                setActiveIndex(2)
                setLoading(false)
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
                const regResponseData = Array.isArray(registration.data)
                    ? registration.data
                    : JSON.parse(registration.data)

                regResponseData.forEach(err => {
                    const index = err.path[1];
                    const seg = guardianErrorsMap[index];
                    const key = `${fieldErrorsMap[index]}_${err?.path[2]}`

                    let field = '';
                    if (err.code === "invalid_type") {
                        fieldErrors.push(`${err.path?.[0].replaceAll('_', ' ').toUpperCase()} ${err?.message}`)
                        field = `${err.path?.[0]} wajib diisi`
                    } else {
                        if (err?.validation && err?.validation === 'email') {
                            fieldErrors.push(`Format Email ${ucwords(seg)} Salah`)
                            field = 'Format Email salah';
                        } else if ((err?.received && err.received === 'undefined') || (err?.code && (err?.code === 'invalid_type' || err?.code === 'invalid_enum_value'))) {
                            fieldErrors.push(`${fieldMaps[err?.path[2]]} ${ucwords(seg)} wajib diisi`)
                            field = `${key} wajib diisi`
                        }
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

                setIsOpen(false);
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
                return;
            }
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <ThanksModal isOpen={isOpen} setIsOpen={setIsOpen} handleSubmit={handleSubmit} activeIndex={activeIndex} />
            <div className="flex flex-col">
                <div className="flex-1 min-h-[calc(100vh-410px)]">
                    <div className="w-full lg:container mx-auto py-6 lg:py-4 md:py-2 px-4 md:px-6 lg:px-10">
                        <div className="rounded-md bg-card text-card-foreground shadow-sm">
                            <div
                                className="mx-auto py-2 md:py-6 px-4 md:px-20 relative border-b-4 border-gray-600 mb-4
                                            after:content-[''] after:absolute after:left-0 after:right-0 
                                            after:bottom-[-6px] after:border-b after:border-gray-500"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex-1 text-base/4 md:text-2xl font-bold">
                                        <p className="text-center">
                                            FORMULIR PENDAFTARAN ONLINE PENERIMAAN SANTRI BARU
                                        </p>
                                        <p className="text-center">
                                            TAHUN AJARAN 2026/2027
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <form onSubmit={confirmRegistration} className="space-y-5">
                                <FormModal
                                    formData={formData}
                                    isVarParams={isVarParams}
                                    disableNext={disableNext}
                                    withDisableTabs={true}
                                    isRestored={isRestored}
                                />
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RegisterPage;
