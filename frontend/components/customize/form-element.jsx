// JANGAN DI EDIT
"use-client"
import React, { forwardRef } from 'react';

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), {
    ssr: false,
});
const JoditEditor = dynamic(() => import("jodit-react"), {
    ssr: false,
});

import Flatpickr from "react-flatpickr";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Skeleton } from "@/components/ui/skeleton";

import { Indonesian } from "flatpickr/dist/l10n/id.js";

import "flatpickr/dist/flatpickr.css";
import "flatpickr/dist/themes/confetti.css";
import 'react-datepicker/dist/react-datepicker.css';

const ValidateForm = (fieldKey, formData, errors, inputRefs) => {
    const newErrors = { ...errors };

    const validateField = (key, field) => {
        const label = field?.options?.label
        if (field?.options?.type === "wyswyg") {
            if (
                !field?.value ||
                field?.value.trim() === "" ||
                field?.value === "<p><br></p>"
            ) {
                newErrors[key] = `${label || key} wajib diisi`;
            } else {
                delete newErrors[key];
            }
        } else if (field?.type === "checkbox") {
            if (field?.required && (!Array.isArray(field?.value) || field?.value.length === 0)) {
                newErrors[key] = `${label || key} wajib dipilih minimal satu`;
            } else {
                delete newErrors[key];
            }
        } else if (field?.options?.type === "radio") {
            if (field?.required && !field?.value) {
                newErrors[key] = `${label} wajib dipilih`;
            } else {
                delete newErrors[key];
            }
        } else {
            if ((!field?.value || field?.value === null) && field?.required) {
                newErrors[key] = `${label || key} wajib diisi`;
            } else {
                delete newErrors[key];
            }
        }
    };

    if (fieldKey) {
        const field = formData?.items[fieldKey];
        validateField(fieldKey, field);

        return {
            isValid: Object.keys(newErrors).length === 0,
            errors: newErrors,
        };
    }

    Object.entries(formData).forEach(([key, elem]) => {
        validateField(key, elem);
    });

    if (Object.keys(newErrors).length > 0) {
        const firstErrorKey = Object.keys(newErrors)[0];
        const firstErrorRef = inputRefs.current[firstErrorKey];
        if (firstErrorRef) {
            firstErrorRef.focus();
        }
        return {
            isValid: false,
            errors: newErrors
        }
    }

    return {
        isValid: true,
        errors: {}
    };
};

const InputField = ({
    element,
    inputOptions,
    isUpdate
}) => {
    const {
        formData,
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange
    } = inputOptions || {}

    const [readonly, setReadonly] = useState(
        element?.options?.readonly !== undefined ? element?.options?.readonly : false
    )
    const fieldName = element?.options?.name
    const hasShownSkeleton = React.useRef({})
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially)

    const minLength = element?.options?.minLength
    const maxLength = element?.options?.maxLength
    const exactLength = element?.options?.exactLength
    const isNumberType = element?.options?.type === "number"
    const isUppercase = element?.options?.uppercase === true

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false)
                hasShownSkeleton.current[fieldName] = true
            }, 500)
            return () => clearTimeout(timer)
        } else {
            setShowSkeleton(false)
        }
    }, [shouldShowInitially, fieldName])

    useEffect(() => {
        if (isUpdate !== undefined) setReadonly(!isUpdate)
        if (element?.options?.readonly) setReadonly(element?.options?.readonly)
    }, [isUpdate])

    useEffect(() => {
        if (!inputOptions?.isRestored && element?.options?.type === "hidden" && onFormDataChange && fieldName) {
            onFormDataChange((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    [fieldName]: {
                        ...prev.items[fieldName],
                        value: element?.value ?? element?.options?.value ?? "",
                    },
                },
            }))
        }
    }, [element?.options?.type, fieldName, element?.value, element?.options?.value])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        let newValue = value

        if (isNumberType) {
            newValue = newValue.replace(/\D/g, "")

            if (exactLength) {
                if (newValue.length > exactLength) {
                    newValue = newValue.slice(0, exactLength)
                }
            } else if (maxLength && newValue.length > maxLength) {
                newValue = newValue.slice(0, maxLength)
            }
        }

        if (isUppercase) {
            newValue = newValue.toUpperCase()
        }

        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [name]: {
                    ...prev.items[name],
                    value: newValue,
                },
            },
        }))
    }

    const handleOnBlur = (e) => {
        const fieldName = e.target.name
        let formErrors = { ...errors }

        const value = formData.items[fieldName]?.value || ""

        if (exactLength && value.length !== exactLength) {
            formErrors[fieldName] = `${formData.items[fieldName]?.options?.label} harus ${exactLength} digit`
        }
        else if (minLength && value.length < minLength) {
            formErrors[fieldName] = `${formData.items[fieldName]?.options?.label} minimal ${minLength} digit`
        } else if (maxLength && value.length > maxLength) {
            formErrors[fieldName] = `${formData.items[fieldName]?.options?.label} maksimal ${maxLength} digit`
        } else {
            // validasi default
            const blurValidate = ValidateForm(fieldName, formData, errors)
            if (blurValidate.errors[fieldName] === undefined) {
                delete formErrors[fieldName]
            } else {
                formErrors = blurValidate.errors
            }
        }

        setErrors(formErrors)
    }

    if (element?.options?.type === "hidden") {
        return (
            <input
                type="hidden"
                name={fieldName}
                id={fieldName}
                ref={(el) => (inputRefs.current[fieldName] = el)}
                value={element?.value ?? element?.options?.value ?? ""}
            />
        )
    }

    return (
        <>
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && (
                        <span className="text-warning"> *</span>
                    )}
                </label>
            )}
            <div className="relative w-full h-[40px]">
                {/* Skeleton */}
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    <Skeleton className="w-full h-full" />
                </div>

                {/* Input asli */}
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${!showSkeleton
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    <Input
                        type={element?.options?.type}
                        name={fieldName}
                        id={fieldName}
                        size="lg"
                        radius="sm"
                        ref={(el) => (inputRefs.current[fieldName] = el)}
                        value={element?.value}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        onBlur={handleOnBlur}
                        readOnly={readonly}
                        autoComplete="off"
                        className={`focus:outline-none focus:ring-0 focus:border-blue-600 peer text-gray-600 disabled:text-gray-400 read-only:bg-gray-200
                                        ${errors[fieldName] ? "border-red-400" : "border-gray-300"}`}
                        placeholder={element?.options?.placeholder}
                    />
                </div>
            </div>
            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </>
    )
}

const TextAreaField = ({
    element,
    inputOptions,
    isUpdate
}) => {
    const {
        formData,
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange
    } = inputOptions || {}

    const [readonly, setReadonly] = useState(
        element?.options?.readonly !== undefined ? element?.options?.readonly : false
    )
    const fieldName = element?.options?.name
    const hasShownSkeleton = React.useRef({})
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially)
    const isUppercase = element?.options?.uppercase === true

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false)
                hasShownSkeleton.current[fieldName] = true // tandai skeleton sudah pernah tampil
            }, 500)
            return () => clearTimeout(timer)
        } else {
            setShowSkeleton(false)
        }
    }, [shouldShowInitially, fieldName]);

    useEffect(() => {
        if (isUpdate !== undefined)
            setReadonly(!isUpdate)

        if (element?.options?.readonly)
            setReadonly(element?.options?.readonly)
    }, [isUpdate])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        let newValue = value

        if (isUppercase) {
            newValue = newValue.toUpperCase()
        }

        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [name]: {
                    ...prev.items[name],
                    value: newValue,
                },
            },
        }))
    }

    const handleOnBlur = (e) => {
        const fieldName = e.target.name
        let formErrors = { ...errors }
        const blurValidate = ValidateForm(fieldName, formData, errors)

        if (blurValidate.errors[fieldName] === undefined) {
            delete formErrors[fieldName]
        } else {
            formErrors = blurValidate.errors
        }

        setErrors(formErrors)
    }

    const getHeight = (rows) => 20 * rows + 26;

    const rows = element?.options?.rows ?? 1;
    const height = getHeight(rows);
    return (
        <>
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && <span className="text-warning"> *</span>}
                </label>
            )}

            <div style={{ "--dynamic-h": `${height}px` }} className={`relative w-full h-[var(--dynamic-h)]`}>
                <div className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                    <Skeleton className="w-full h-full" />
                </div>

                <div className={`absolute inset-0 transition-opacity duration-500 ${!showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                    <textarea
                        name={fieldName}
                        id={fieldName}
                        rows={rows}
                        ref={(el) => (inputRefs.current[fieldName] = el)}
                        value={element?.value}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        onBlur={handleOnBlur}
                        readOnly={readonly}
                        autoComplete="off"
                        placeholder={element?.options?.placeholder}
                        className={`w-full rounded-md border p-3 text-gray-600 resize-none
                    focus:outline-none focus:ring-0 focus:border-blue-600
                    disabled:text-gray-400 read-only:bg-gray-200
                    ${errors[fieldName] ? "border-red-400" : "border-gray-300"}`}
                    />
                </div>
            </div>

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </>
    )
}

const SelectField = forwardRef(({ element, dataOptions, selectOptions }, ref) => {
    const {
        formData,
        inputRefs,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange,
        handleInputChange,
        setLoading
    } = selectOptions || {};

    const isSearchable = element?.searchable && false
    const fieldName = element?.options?.name
    const hasShownSkeleton = React.useRef({})
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially)
    const menuHeight = element?.options?.height

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false)
                hasShownSkeleton.current[fieldName] = true // tandai skeleton sudah pernah tampil
            }, 500)
            return () => clearTimeout(timer)
        } else {
            setShowSkeleton(false)
        }
    }, [shouldShowInitially, fieldName]);

    const customStyles = (isError) => ({
        control: (base, state) => ({
            ...base,
            minHeight: '40px',
            height: '40px',
            borderWidth: "1px",
            borderColor: isError
                ? "#f87171"
                : state.isFocused
                    ? "#2563eb"
                    : "#ced4da",
            boxShadow: "none",
        }),
        option: (base, { isFocused }) => ({
            ...base,
            backgroundColor: isFocused ? "#3b82f6" : "white",
            color: isFocused ? "white" : "#111827",
        }),
        menu: (base) => ({
            ...base,
            borderRadius: "0.375rem",
            overflow: "hidden",
        }),
        ...(menuHeight && {
            menuList: (base) => ({
                ...base,
                maxHeight: menuHeight,
                overflow: "auto",
            }),
        }),
    });

    const handleSelectAjax = async (selectAjax, payload) => {
        const target = selectAjax.target;

        if (selectAjax.func) {
            const response = await selectAjax.func(payload)
            onFormDataChange((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    [target]: {
                        ...prev.items[target],
                        selectOptions: response,
                    },
                },
            }));
            setTimeout(() => {
                setLoading(false)
            }, 500)

        }
    }

    const handleSelectOnChangeFunction = async (selectFunction, payload) => {
        if (selectFunction.func) {
            const response = await selectFunction.func(payload);
        }
    }

    const handleSelectChange = (selectedOption) => {
        const { name } = element?.options;

        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [name]: {
                    ...prev.items[name],
                    value: selectedOption ? selectedOption.value : ""
                },
            }
        }));

        if (formData.items[name]?.onChangeFunction) {
            handleSelectOnChangeFunction(formData.items[name]?.onChangeFunction, selectedOption.value)
        }

        if (formData.items[name]?.ajax) {
            setLoading(true)
            if (!Array.isArray(formData.items[name]?.ajax)) {
                handleSelectAjax(formData.items[name]?.ajax, selectedOption.value)
            } else if (Array.isArray(formData.items[name]?.ajax)) {
                formData.items[name]?.ajax.map((ajax) => {
                    handleSelectAjax(ajax, selectedOption.value)
                })
            }
        }
    };

    useEffect(() => {
        if (!selectOptions?.isRestored && element?.selected) {
            const defaultValues = element?.selectOptions.find(opt => opt.label === element?.selected);
            if (defaultValues) {
                handleSelectChange(defaultValues);
            }
        }
    }, [element?.selected, element?.selectOptions]);

    const getSelectedLabel = (value, options = []) => {
        const selectedOption = options.find(option => option.value === value);
        return selectedOption ? { label: selectedOption.label, value: selectedOption.value } : null;
    };

    const handleOnBlur = (selectName) => {
        let formErrors = { ...errors };
        const blurValidate = ValidateForm(selectName, formData, errors)

        if (blurValidate.errors[selectName] === undefined) {
            delete formErrors[selectName];
        } else {
            formErrors = (blurValidate.errors)
        }

        setErrors(formErrors)
    }

    return (
        <>
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && (<span className="text-warning"> *</span>)}
                </label>
            )}

            <div className="relative w-full h-[40px]">
                <div className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                    <Skeleton className="w-full h-full" />
                </div>

                <div className={`absolute inset-0 transition-opacity duration-500 ${!showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                    <Select
                        name={fieldName}
                        instanceId={fieldName}
                        inputId={fieldName}
                        inputRef={ref}
                        className={`focus:outline-none focus:ring-0 focus:border-blue-400 peer text-gray-600 disabled:text-gray-400 relative read-only:bg-gray-200
                    ${errors[fieldName] ? "border-red-400" : "border-gray-300"}`}
                        value={getSelectedLabel(element.value, dataOptions)}
                        onChange={handleSelectChange}
                        onBlur={() => handleOnBlur(fieldName)}
                        options={dataOptions}
                        isSearchable={isSearchable}
                        isDisabled={(element?.disabled) ? element?.disabled : isSubmitting}
                        placeholder={element?.options?.placeholder}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        onInputChange={handleInputChange}
                        menuPlacement={element?.options?.placement ?? "auto"}
                        styles={customStyles(errors[fieldName])}
                    />
                </div>
            </div>
            {errors[fieldName] ? (<p className="text-[13px] text-destructive mt-2">{errors[fieldName]}</p>) : ""}
        </>
    )
})

const DatePickerField = ({
    element,
    inputOptions,
    isUpdate
}) => {
    const {
        formData,
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange,
    } = inputOptions;

    const [readonly, setReadonly] = useState(
        element?.options?.readonly ?? false
    );
    const fieldName = element?.options?.name;

    const hasShownSkeleton = React.useRef({});
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value;
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially);
    const [currentValue, setCurrentValue] = useState(element?.value || "");

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false);
                hasShownSkeleton.current[fieldName] = true;
            }, 500);
            return () => clearTimeout(timer);
        } else {
            setShowSkeleton(false);
        }
    }, [shouldShowInitially, fieldName]);

    useEffect(() => {
        if (isUpdate !== undefined) setReadonly(!isUpdate);
        if (element?.options?.readonly) setReadonly(element?.options?.readonly);
    }, [isUpdate]);

    const validateField = (value) => {
        const updatedFormData = {
            ...formData,
            items: {
                ...formData.items,
                [fieldName]: {
                    ...formData.items[fieldName],
                    value,
                },
            },
        };

        let formErrors = { ...errors };
        const validation = ValidateForm(fieldName, updatedFormData, errors);

        if (validation.errors[fieldName] === undefined) {
            delete formErrors[fieldName];
        } else {
            formErrors[fieldName] = validation.errors[fieldName];
        }

        setErrors(formErrors);
    };

    const handleChange = (fieldName, date) => {
        const formatted = date
            ? new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(date)
            : "";

        setCurrentValue(formatted);

        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [fieldName]: {
                    ...prev.items[fieldName],
                    value: formatted,
                },
            },
        }));

        validateField(formatted);
    };

    const handleBlur = () => {
        validateField(currentValue);
    };

    const handleValueUpdate = React.useCallback(
        (selectedDates, dateStr) => {
            if (!dateStr && currentValue !== "") {
                setCurrentValue("");
                onFormDataChange((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        [fieldName]: {
                            ...prev.items[fieldName],
                            value: "",
                        },
                    },
                }));
                validateField("");
            }
        },
        [currentValue, onFormDataChange, fieldName]
    );

    const currentYear = new Date().getFullYear();
    const past = element?.options?.yearRange?.past ?? 60;
    const future = element?.options?.yearRange?.future ?? 0;
    const startYear = currentYear - past;
    const endYear = currentYear + future;

    return (
        <div className="relative w-full">
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && <span className="text-warning"> *</span>}
                </label>
            )}

            <div className="relative w-full h-[40px]">
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                >
                    <Skeleton className="w-full h-full" />
                </div>

                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${!showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                >
                    <Flatpickr
                        id={fieldName}
                        tabIndex={-1}
                        value={currentValue}
                        onChange={(dates) => handleChange(fieldName, dates[0] || null)}
                        onClose={handleBlur}
                        onValueUpdate={handleValueUpdate}
                        disabled={isSubmitting}
                        readOnly={readonly}
                        options={{
                            dateFormat: "Y-m-d",
                            allowInput: true,
                            locale: Indonesian,
                            onReady: (selectedDates, dateStr, instance) => {
                                if (
                                    instance.currentYearElement &&
                                    instance.currentYearElement.parentNode?.classList?.contains("numInputWrapper")
                                ) {
                                    const wrapper = instance.currentYearElement.parentNode;
                                    wrapper.parentNode.replaceChild(instance.currentYearElement, wrapper);
                                }

                                const yearInput = instance.currentYearElement;
                                if (yearInput) {
                                    const yearSelect = document.createElement("select");
                                    yearSelect.className =
                                        yearInput.className +
                                        " bg-transparent text-gray-800 font-normal cursor-pointer border-0 focus:ring-0 focus:outline-none";
                                    yearSelect.setAttribute("aria-label", "Year");

                                    for (let y = endYear; y >= startYear; y--) {
                                        const option = document.createElement("option");
                                        option.value = y;
                                        option.text = y;
                                        if (y === instance.currentYear) option.selected = true;
                                        yearSelect.appendChild(option);
                                    }

                                    yearInput.parentNode.replaceChild(yearSelect, yearInput);
                                    yearSelect.addEventListener("change", (e) => {
                                        instance.changeYear(parseInt(e.target.value, 10));
                                    });
                                    instance.currentYearElement = yearSelect;
                                }

                                let monthSelect =
                                    instance.calendarContainer?.querySelector(".flatpickr-monthDropdown-months") ||
                                    document.querySelector(".flatpickr-monthDropdown-months");

                                if (monthSelect) {
                                    if (!monthSelect.classList.contains("fp-custom-month")) {
                                        monthSelect.classList.add(
                                            "fp-custom-month",
                                            "bg-transparent",
                                            "text-gray-800",
                                            "font-normal",
                                            "border-0",
                                            "focus:outline-none",
                                        );
                                    }

                                    if (!document.getElementById("flatpickr-custom-styles")) {
                                        const style = document.createElement("style");
                                        style.id = "flatpickr-custom-styles";
                                        style.innerHTML = `
                                            select.flatpickr-monthDropdown-months option,
                                            select.fp-custom-month option,
                                            select.flatpickr-year-dropdown option {
                                                background-color: white !important;
                                                color: black !important;
                                            }

                                            select.fp-custom-month:focus,
                                            select.flatpickr-year-dropdown:focus {
                                                background-color: white !important;
                                                color: black !important;
                                            }
                                        `;
                                        document.head.appendChild(style);
                                    }
                                }
                            },
                        }}
                        placeholder={element?.options?.placeholder || "Pilih tanggal"}
                        className={`w-full px-3 py-2 text-sm border rounded text-gray-600 h-10 
                                    focus:outline-none focus:ring-0 focus:border-blue-600 peer 
                                    disabled:text-gray-400 read-only:bg-gray-200
                                    ${errors[fieldName] ? "border-red-400" : "border-gray-300"}`}
                        ref={(el) => (inputRefs.current[fieldName] = el)}
                        autoComplete="off"
                    />
                </div>
            </div>

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">{errors[fieldName]}</p>
            )}
        </div>
    );
};

const TimeRangeField = ({ element, inputOptions, isUpdate }) => {
    const {
        formData,
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange,
    } = inputOptions;

    const fieldName = element?.options?.name;

    const initialValue = element?.value || "";
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [readonly, setReadonly] = useState(
        element?.options?.readonly ?? false
    );

    // preload kalau edit
    useEffect(() => {
        if (initialValue.includes("-")) {
            const [start, end] = initialValue.split("-");
            setStartTime(start.trim());
            setEndTime(end.trim());
        }
    }, [initialValue]);

    useEffect(() => {
        if (isUpdate !== undefined) setReadonly(!isUpdate);
        if (element?.options?.readonly) setReadonly(true);
    }, [isUpdate]);

    const formatTime = (date) => {
        if (!date) return "";
        return new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: "Asia/Jakarta",
        }).format(date);
    };

    // Tambahkan helper function isEndTimeAfterStart
    const isEndTimeAfterStart = (start, end) => {
        if (!start || !end) return true;

        const [sh, sm] = start.split(":").map(Number);
        const [eh, em] = end.split(":").map(Number);

        return eh > sh || (eh === sh && em > sm);
    };

    // Ubah updateFormValue sesuai instruksi
    const updateFormValue = (start, end) => {
        let value = "";

        if (start && end) {
            if (!isEndTimeAfterStart(start, end)) {
                setErrors((prev) => ({
                    ...prev,
                    [fieldName]: "Jam selesai harus lebih besar dari jam mulai",
                }));
                return;
            } else {
                setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy[fieldName];
                    return copy;
                });
                value = `${start} - ${end}`;
            }
        }

        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [fieldName]: {
                    ...prev.items[fieldName],
                    value,
                },
            },
        }));
    };

    return (
        <div className="relative w-full">
            {element?.options?.label && (
                <label className="block font-semibold mb-1">
                    {element.options.label}
                    {element.required && <span className="text-warning"> *</span>}
                </label>
            )}

            <div className="flex items-center gap-2">
                {/* Jam Mulai */}
                <Flatpickr
                    options={{
                        enableTime: true,
                        noCalendar: true,
                        dateFormat: "H:i",
                        time_24hr: true,
                    }}
                    value={startTime}
                    onChange={(dates) => {
                        const value = formatTime(dates[0]);
                        setStartTime(value);
                        updateFormValue(value, endTime);
                    }}
                    disabled={readonly || isSubmitting}
                    placeholder="Mulai"
                    className="w-full px-3 py-2 text-sm border rounded h-10"
                    ref={(el) => (inputRefs.current[`${fieldName}_start`] = el)}
                />

                <span className="text-gray-500 font-semibold">–</span>

                {/* Jam Selesai */}
                <Flatpickr
                    options={{
                        enableTime: true,
                        noCalendar: true,
                        dateFormat: "H:i",
                        time_24hr: true,
                    }}
                    value={endTime}
                    onChange={(dates) => {
                        const value = formatTime(dates[0]);
                        setEndTime(value);
                        updateFormValue(startTime, value);
                    }}
                    disabled={readonly || isSubmitting}
                    placeholder="Selesai"
                    className="w-full px-3 py-2 text-sm border rounded h-10"
                    ref={(el) => (inputRefs.current[`${fieldName}_end`] = el)}
                />
            </div>

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </div>
    );
};

const WyswygField = ({ element, wyswygOptions, isUpdate }) => {
    const {
        formData,
        inputRefs,
        useRef,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange,
    } = wyswygOptions || {};

    const editor = useRef(null);
    const fieldName = element?.options?.name;

    const [readonly, setReadonly] = useState(
        element?.options?.readonly !== undefined ? element?.options?.readonly : false
    );
    const [content, setContent] = useState(element?.value || "");

    // Skeleton
    const hasShownSkeleton = React.useRef({});
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value;
    const [showSkeleton, setShowSkeleton] = useState(shouldShowInitially);

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false);
                hasShownSkeleton.current[fieldName] = true;
            }, 500);
            return () => clearTimeout(timer);
        } else {
            setShowSkeleton(false);
        }
    }, [shouldShowInitially, fieldName]);

    // Handle readonly toggle
    useEffect(() => {
        if (isUpdate !== undefined) setReadonly(!isUpdate);
        if (element?.options?.readonly) setReadonly(element?.options?.readonly);
    }, [isUpdate]);

    // Hidden type auto sync ke formData
    useEffect(() => {
        if (element?.options?.type === "hidden" && onFormDataChange && fieldName) {
            onFormDataChange((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    [fieldName]: {
                        ...prev.items[fieldName],
                        value: element?.value ?? element?.options?.value ?? "",
                    },
                },
            }));
        }
    }, [element?.options?.type, fieldName, element?.value, element?.options?.value]);

    // Jodit config
    const configJodit = {
        cleanHTML: {
            removeEmptyBlocks: false,
            fillEmptyParagraph: false,
        },
        style: { fontSize: "14px" },
        height: element?.options?.height || 400,
        placeholder: element?.options?.placeholder || "Ketik sesuatu di sini...",
        readonly: readonly,
        askBeforePasteHTML: false,    // jangan tanya konfirmasi
        askBeforePasteFromWord: false, // langsung tempel dari Word/Docs
        pasteHTMLAction: "insert_as_html",
        enter: "P",
        allowTags: ["p", "br", "ul", "ol", "li"],
        events: {
            beforePaste: (event) => {
                return true;
            },
            paste: (event) => {
                return true;
            }
        },
        style: {
            fontSize: "14px",
            ul: { listStyle: "disc", marginLeft: "20px", paddingLeft: "20px" },
            ol: { listStyle: "decimal", marginLeft: "20px", paddingLeft: "20px" }
        }
    };

    const handleEditorBlur = (value) => {
        setContent(value);
        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [fieldName]: {
                    ...prev.items[fieldName],
                    value,
                },
            },
        }));

        let formErrors = { ...errors };
        const blurValidate = ValidateForm(fieldName, formData, errors);

        if (blurValidate.errors[fieldName] === undefined) {
            delete formErrors[fieldName];
        } else {
            formErrors = blurValidate.errors
        }
        setErrors(formErrors);
    };

    if (element?.options?.type === "hidden") {
        return (
            <input
                type="hidden"
                name={fieldName}
                id={fieldName}
                ref={(el) => (inputRefs.current[fieldName] = el)}
                value={element?.value ?? element?.options?.value ?? ""}
            />
        );
    }

    return (
        <>
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && <span className="text-warning"> *</span>}
                </label>
            )}

            <div className="relative w-full">
                {/* Skeleton */}
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"
                        }`}
                >
                    <Skeleton className="w-full h-[200px]" />
                </div>

                {/* Jodit Editor */}
                <div
                    className={`transition-opacity duration-500 ${!showSkeleton ? "opacity-100" : "opacity-0 pointer-events-none"
                        }`}
                >
                    <JoditEditor
                        ref={editor}
                        value={content}
                        config={configJodit}
                        onBlur={handleEditorBlur}
                        tabIndex={1}
                    />
                </div>
            </div>

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </>
    );
};

const CheckboxGroup = ({
    element,
    inputOptions,
    isUpdate
}) => {
    const {
        formData,
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange
    } = inputOptions || {}

    const fieldName = element?.options?.name
    const [readonly, setReadonly] = useState(
        element?.options?.readonly !== undefined
            ? element?.options?.readonly
            : false
    )
    const hasShownSkeleton = React.useRef({})

    const isValueEmpty =
        element?.value === undefined ||
        (Array.isArray(element?.value) && element?.value.length === 0)
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && isValueEmpty

    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially)

    // Skeleton animasi
    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false)
                hasShownSkeleton.current[fieldName] = true
            }, 500)
            return () => clearTimeout(timer)
        } else {
            setShowSkeleton(false)
        }
    }, [shouldShowInitially, fieldName])

    // Update readonly jika `isUpdate` berubah
    useEffect(() => {
        if (isUpdate !== undefined) setReadonly(!isUpdate)
        if (element?.options?.readonly) setReadonly(element?.options?.readonly)
    }, [isUpdate])

    const handleCheckboxOnCheckFunction = async (selectFunction, payload) => {
        if (selectFunction.func) {
            const response = await selectFunction.func(payload);
        }
    }

    // Sync default value ke formData
    useEffect(() => {
        if (onFormDataChange && fieldName && !formData?.items?.[fieldName]) {
            onFormDataChange((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    [fieldName]: {
                        value: element?.value ?? element?.options?.value ?? [],
                    },
                },
            }))
        }
    }, [fieldName])

    const handleCheckboxChange = (checked, value) => {
        console.log('CHECKED : ', checked)
        console.log('VALUE : ', value)
        // console.log(formData.items[fieldName])
        // console.log(formData.items[fieldName]?.onCheckFunction)
        if (formData.items[fieldName]?.onCheckFunction) {
            handleCheckboxOnCheckFunction(formData.items[fieldName]?.onCheckFunction, checked)
        }

        onFormDataChange((prev) => {
            const prevValues = prev.items?.[fieldName]?.value || []
            const newValues = checked
                ? [...prevValues, value]
                : prevValues.filter((v) => v !== value)

            return {
                ...prev,
                items: {
                    ...prev.items,
                    [fieldName]: {
                        ...prev.items[fieldName],
                        value: newValues,
                    },
                },
            }
        })
    }

    const handleOnBlur = () => {
        const formErrors = { ...errors }
        const blurValidate = ValidateForm(fieldName, formData, errors)

        if (blurValidate.errors[fieldName] === undefined) delete formErrors[fieldName]

        setErrors(formErrors)
    }

    const selectedValues = formData?.items?.[fieldName]?.value || []

    return (
        <>
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && <span className="text-warning"> *</span>}
                </label>
            )}

            <div className="relative w-full h-[40px]">
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    <Skeleton className="w-full h-full" />
                </div>

                <div
                    className={`absolute inset-0 flex gap-6 flex-wrap transition-opacity duration-500 ${!showSkeleton
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    {element?.options?.items?.map((opt, idx) => {
                        return (
                            <div
                                key={`${fieldName}-${idx}`}
                                className="flex items-center gap-2 cursor-pointer"
                            >
                                <Checkbox
                                    id={`${fieldName}-${idx}`}
                                    name={`${fieldName}`}
                                    checked={selectedValues.includes(opt.value)}
                                    onCheckedChange={(checked) =>
                                        handleCheckboxChange(checked, opt.value)
                                    }
                                    onBlur={handleOnBlur}
                                    disabled={isSubmitting || readonly}
                                    ref={(el) =>
                                        (inputRefs.current[`${fieldName}-${idx}`] = el)
                                    }
                                />
                                <label
                                    htmlFor={`${fieldName}-${idx}`}
                                    className="text-gray-700 cursor-pointer"
                                >
                                    {opt.label}
                                </label>
                            </div>
                        )
                    })}
                </div>
            </div>

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </>
    )
}

const RadioButtonGroup = ({ element, inputOptions, isUpdate }) => {
    const {
        formData,
        inputRefs,
        useState,
        useEffect,
        isSubmitting,
        errors,
        setErrors,
        onFormDataChange,
    } = inputOptions || {}

    const fieldName = element?.options?.name
    const hasShownSkeleton = React.useRef({})
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially)

    const [readonly, setReadonly] = useState(
        element?.options?.readonly !== undefined ? element?.options?.readonly : false
    )

    // animasi skeleton
    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false)
                hasShownSkeleton.current[fieldName] = true
            }, 500)
            return () => clearTimeout(timer)
        } else {
            setShowSkeleton(false)
        }
    }, [shouldShowInitially, fieldName])

    // update readonly kalau isUpdate berubah
    useEffect(() => {
        if (isUpdate !== undefined) setReadonly(!isUpdate)
        if (element?.options?.readonly) setReadonly(element?.options?.readonly)
    }, [isUpdate])

    // sync default value ke formData
    useEffect(() => {
        if (!inputOptions?.isRestored && onFormDataChange && fieldName) {
            onFormDataChange((prev) => ({
                ...prev,
                [fieldName]: {
                    ...prev[fieldName],
                    value: element?.value ?? "",
                },
            }))
        }
    }, [element?.value, fieldName])

    const handleChange = (value) => {
        onFormDataChange((prev) => ({
            ...prev,
            [fieldName]: {
                ...prev[fieldName],
                value,
            },
        }))
    }

    const handleOnBlur = () => {
        const formErrors = { ...errors }
        const blurValidate = ValidateForm(fieldName, formData, errors)

        if (blurValidate.errors[fieldName] === undefined) delete formErrors[fieldName]

        setErrors(formErrors)
    }

    return (
        <div className="mb-4">
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && <span className="text-warning"> *</span>}
                </label>
            )}

            {/* Skeleton */}
            {showSkeleton ? (
                <Skeleton className="w-full h-[40px]" />
            ) : (
                <RadioGroup
                    ref={(el) => (inputRefs.current[fieldName] = el)}
                    value={formData?.[fieldName]?.value || ""}
                    onValueChange={handleChange}
                    onBlur={handleOnBlur}
                    disabled={isSubmitting || readonly}
                    className="flex flex-col gap-2"
                >
                    {element?.options?.items?.map((opt, idx) => (
                        <label
                            key={idx}
                            htmlFor={`${fieldName}-${idx}`}
                            className="flex items-center space-x-2 cursor-pointer text-gray-700"
                        >
                            <RadioGroupItem
                                value={opt.value}
                                id={`${fieldName}-${idx}`}
                                disabled={readonly}
                            />
                            <span>{opt.label}</span>
                        </label>
                    ))}
                </RadioGroup>
            )}

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </div>
    )
}

const FileUploadField = ({ element, inputOptions, isUpdate }) => {
    const {
        inputRefs,
        useEffect,
        errors,
        setErrors,
        onFormDataChange,
    } = inputOptions || {}

    const fieldName = element?.options?.name
    const hasShownSkeleton = React.useRef({})
    const shouldShowInitially = !hasShownSkeleton.current[fieldName] && !element?.value
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially)
    const acceptFile = element?.option?.accept || "image";

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false)
                hasShownSkeleton.current[fieldName] = true
            }, 500)
            return () => clearTimeout(timer)
        } else {
            setShowSkeleton(false)
        }
    }, [shouldShowInitially, fieldName])

    const baseAcceptFile = [".jpg", ".jpeg", ".png", ".pdf"];
    function getAcceptFile(param) {
        if (param === "image") {
            return baseAcceptFile.filter(ext => ext !== ".pdf"); // hanya image
        } else if (param === "file" || param === "pdf") {
            return [".pdf"]; // hanya pdf
        } else {
            return baseAcceptFile; // semua
        }
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validasi tipe file
        const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
        if (!allowedTypes.includes(file.type)) {
            setErrors({
                ...errors,
                [fieldName]: 'Hanya boleh upload JPG, PNG, atau PDF!'
            })
            e.target.value = "";
            return;
        }

        // Validasi ukuran file
        const maxSize = 2 * 1024 * 1024;
        if (file.size > maxSize) {
            setErrors({
                ...errors,
                [fieldName]: 'Ukuran file tidak boleh lebih dari 2 MB!'
            })
            e.target.value = "";
            return;
        }

        delete errors[fieldName]

        const reader = new FileReader();
        reader.onloadend = () => {
            onFormDataChange((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    [fieldName]: {
                        ...prev.items[fieldName],
                        value: reader.result
                    },
                },
            }))
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="mb-4">
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"} mb-1`}
                >
                    {element?.options?.label}
                    {element?.required && (
                        <span className="text-warning"> *</span>
                    )}
                </label>
            )}
            <div className="relative w-full h-[40px]">
                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${showSkeleton
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    <Skeleton className="w-full h-full" />
                </div>

                <div
                    className={`absolute inset-0 transition-opacity duration-500 ${!showSkeleton
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    <Input
                        type={element?.options?.type}
                        name={fieldName}
                        id={fieldName}
                        ref={(el) => (inputRefs.current[fieldName] = el)}
                        accept={getAcceptFile(acceptFile).join(',')}
                        size="lg"
                        radius="sm"
                        onChange={(e) => handleFileChange(e)}
                        className={`focus:outline-none focus:ring-0 focus:border-blue-600 peer text-gray-600 disabled:text-gray-400
                        ${errors[fieldName] ? "border-red-400" : "border-gray-300"}`}
                    />
                </div>
            </div>
            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">{errors[fieldName]}</p>
            )}
        </div >
    )
}

const ProfilePictureUploadField = ({ element, inputOptions, isUpdate }) => {
    const {
        inputRefs,
        useEffect,
        errors,
        setErrors,
        onFormDataChange,
    } = inputOptions || {};

    const fieldName = element?.options?.name || "profile_picture";
    const hasShownSkeleton = React.useRef({});
    const shouldShowInitially =
        !hasShownSkeleton.current[fieldName] && !element?.value;
    const [showSkeleton, setShowSkeleton] = React.useState(shouldShowInitially);
    const [preview, setPreview] = React.useState(element?.value || null);

    useEffect(() => {
        if (shouldShowInitially) {
            const timer = setTimeout(() => {
                setShowSkeleton(false);
                hasShownSkeleton.current[fieldName] = true;
            }, 500);
            return () => clearTimeout(timer);
        } else {
            setShowSkeleton(false);
        }
    }, [shouldShowInitially, fieldName]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png"];
        if (!allowedTypes.includes(file.type)) {
            setErrors({
                ...errors,
                [fieldName]: "Hanya boleh upload JPG atau PNG!",
            });
            e.target.value = "";
            return;
        }

        const maxSize = 2 * 1024 * 1024;
        if (file.size > maxSize) {
            setErrors({
                ...errors,
                [fieldName]: "Ukuran file tidak boleh lebih dari 2 MB!",
            });
            e.target.value = "";
            return;
        }

        delete errors[fieldName];
        setErrors({ ...errors });

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
            onFormDataChange((prev) => ({
                ...prev,
                items: {
                    ...prev.items,
                    [fieldName]: {
                        ...prev.items[fieldName],
                        value: reader.result,
                    },
                },
            }));
        };
        reader.readAsDataURL(file);
    };

    const handleRemove = () => {
        setPreview(null);
        onFormDataChange((prev) => ({
            ...prev,
            items: {
                ...prev.items,
                [fieldName]: {
                    ...prev.items[fieldName],
                    value: null,
                },
            },
        }));
    };

    return (
        <div className="mb-4 flex flex-col items-center gap-3">
            {element?.options?.label && (
                <label
                    htmlFor={fieldName}
                    className={`block font-semibold ${errors[fieldName] ? "text-red-400" : "text-gray-700"
                        }`}
                >
                    {element?.options?.label}
                    {element?.required && <span className="text-warning"> *</span>}
                </label>
            )}

            {/* SKELETON */}
            {showSkeleton ? (
                <Skeleton className="w-28 h-28 rounded-full" />
            ) : (
                <div className="relative">
                    <div className="w-28 h-28 rounded-full border border-gray-300 overflow-hidden bg-gray-100 flex items-center justify-center">
                        {preview ? (
                            <img
                                src={preview}
                                alt="Profile Preview"
                                className="object-cover w-full h-full"
                            />
                        ) : (
                            <span className="text-gray-400 text-sm">No Image</span>
                        )}
                    </div>
                    {preview && (
                        <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-xs px-2 py-1"
                            onClick={handleRemove}
                        >
                            Hapus
                        </Button>
                    )}
                </div>
            )}

            {/* INPUT FILE */}
            {!showSkeleton && (
                <>
                    <input
                        id={fieldName}
                        type="file"
                        accept="image/jpeg,image/png"
                        ref={(el) => (inputRefs.current[fieldName] = el)}
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => inputRefs.current[fieldName]?.click()}
                    >
                        {preview ? "Ganti Foto" : "Upload Foto"}
                    </Button>
                </>
            )}

            {errors[fieldName] && (
                <p className="text-[13px] text-destructive mt-2">
                    {errors[fieldName]}
                </p>
            )}
        </div>
    );
};

const FormElement = {
    ValidateForm,
    InputField,
    TextAreaField,
    SelectField,
    DatePickerField,
    TimeRangeField,
    WyswygField,
    CheckboxGroup,
    RadioButtonGroup,
    FileUploadField,
    ProfilePictureUploadField
};

export default FormElement;