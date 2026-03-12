"use client"
import { useEffect, useState, useRef } from "react";

import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { showToast } from "@/components/customize/toast";
import FormElement from "@/components/customize/form-element";

import Schools from "@api/schools"
import { useLoadingStore } from "@/store";

// const permissions = ["CREATE", "READ", "UPDATE", "DELETE"];
const colSpanMap = {
    1: 'col-span-12',
    2: 'col-span-6',
    3: 'col-span-4',
    4: 'col-span-3',
    6: 'col-span-2',
    12: 'col-span-1'
};

const EditTemplate = ({ templateId }) => {
    const [template, setTemplate] = useState({});

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});

    const { setLoading } = useLoadingStore();

    const templateDetail = async () => {
        try {
            const response = await Schools.template.detail(templateId)

            if (response.success) {
                setTemplate(response?.data)
            }
        } catch (error) {
            console.error('Error Get Template Detail : ', error)
        }
    }

    useEffect(() => {
        templateDetail();
    }, [])

    const [formData, setFormData] = useState({});
    useEffect(() => {
        if (Object.keys(template).length > 0) {
            setFormData({
                items: {
                    name: {
                        type: "input",
                        required: true,
                        value: template?.name || "",
                        options: {
                            type: "text",
                            name: "name",
                            label: "Nama Template",
                            readonly: true,
                        },
                        col: 2
                    },
                    code: {
                        type: "input",
                        required: true,
                        value: template?.code || "",
                        options: {
                            type: "text",
                            name: "code",
                            label: "Code Template",
                            readonly: true,
                        },
                        col: 2
                    },
                    template: {
                        type: "wyswyg",
                        required: true,
                        value: template?.template || "",
                        options: {
                            type: "wyswyg",
                            name: "template",
                            label: "Code Template",
                            height: 800
                        },
                        col: 1
                    },
                }
            })
        }
    }, [template]);

    const inputOptions = {
        formData: formData,
        inputRefs: inputRefs,
        useState: useState,
        useEffect: useEffect,
        isSubmitting: isSubmitting,
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData,
        onFormDataChange: setFormData,
        setLoading: setLoading
    }

    const wyswygOptions = {
        formData: formData,
        useRef: useRef,
        useState: useState,
        useEffect: useEffect,
        errors: errors,
        setErrors: setErrors,
        onFormDataChange: setFormData,
    }

    const renderFormFields = (item, inputOptions) => {
        let field = null;

        switch (item.type) {
            case 'input':
                field = (
                    <FormElement.InputField
                        key={item?.options?.name}
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break;

            case 'wyswyg':
                field = (
                    <FormElement.WyswygField
                        key={item?.options?.name}
                        element={item}
                        wyswygOptions={wyswygOptions}
                        isUpdate={true}
                    />
                );
                break;

            default:
                field = null;
        }

        return (
            <div key={item?.options?.name} className="w-full group mb-2">
                {field}
            </div>
        );
    };

    const handleSubmit = async (e) => {
        setLoading(true);
        try {
            e.preventDefault();
            const validation = FormElement.ValidateForm(null, formData.items, errors, inputRefs);

            setErrors(validation.errors)
            if (!validation.isValid) {
                setLoading(true)
                showToast("error", "Form validation failed. Please fix errors.", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)

                return;
            }

            const dataUpdate = {
                template: formData?.items?.template?.value
            }

            const response = await Schools.template.update(templateId, dataUpdate)

            if (response?.success) {
                setIsSubmitting(true);
                showToast("success", `Berhasil mengubah data template ${template.name}`, 1500);
                setTimeout(() => {
                    window.location.href = "/cms/template";
                }, 1500)
            } else {
                showToast("error", response.message);
            }
        } catch (error) {
            console.error('Error Submit Handle : ', error)
        }
    }

    return (
        <>
            <CardHeader className="flex-row items-center border-none mb-0">
                <div className="flex-1">
                    <CardTitle>Edit Template</CardTitle>
                    <CardDescription>{template?.name}</CardDescription>
                </div>
                <Button
                    className="mt-4"
                    onClick={handleSubmit}
                    color="success"
                >
                    Ubah
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">

                    <div className="grid grid-cols-12 gap-x-[20px] gap-y-3">
                        {Object.entries(formData?.items || {}).map(([key, item]) => {
                            return (
                                <div
                                    key={`div-default-row-${key}`}
                                    className={colSpanMap[item.col] ?? "col-span-12"}
                                >
                                    {renderFormFields(item, inputOptions)}
                                </div>
                            )
                        })}
                    </div>

                </div>
            </CardContent>
        </>
    )
}

export default EditTemplate;