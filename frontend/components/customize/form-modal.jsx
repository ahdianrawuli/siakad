// JANGAN DI EDIT

import React, { useEffect, useState, useRef } from "react";

import FormElement from "@/components/customize/form-element";
import { Stepper, Step, StepLabel } from "@/components/ui/steps";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger
} from "@/components/ui/tabs";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button"

import {
    DialogClose,
} from "@/components/ui/dialog";

import { useMediaQuery } from "@/hooks/use-media-query";

import { cn } from "@/lib/utils";
import { useLoadingStore } from "@/store";

const FormModal = React.forwardRef((props, ref) => {
    const submitText = props.submitText || "Submit";
    const { setLoading } = useLoadingStore();
    const inputRefs = useRef({});
    const {
        formData,
        isVarParams = {},
        closeButton = false,
        disableNext,
        withDisableTabs = false,
        className,
        func
    } = props;

    const hasRemoveGrouping = formData?.format?.has_remove_grouping ?? false

    const inputOptions = {
        formData: formData,
        inputRefs: inputRefs,
        useState: useState,
        useEffect: useEffect,
        isSubmitting: isVarParams.isSubmitting && false,
        errors: isVarParams.errors,
        setErrors: isVarParams.setErrors,
        onFormDataChange: isVarParams.setFormData,
        setLoading: setLoading
    }

    const selectOptions = {
        formData: formData,
        inputRefs: inputRefs,
        useEffect: useEffect,
        isSubmitting: isVarParams.isSubmitting && false,
        errors: isVarParams.errors,
        setErrors: isVarParams.setErrors,
        onFormDataChange: isVarParams.setFormData,
        setLoading: setLoading
    }

    const renderFormFields = (item, inputOptions, selectOptions) => {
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
            case 'textarea':
                field = (
                    <FormElement.TextAreaField
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break;
            case 'select':
                field = (
                    <FormElement.SelectField
                        ref={(el) => (inputRefs.current[item.options.name] = el)}
                        element={item}
                        dataOptions={item.selectOptions}
                        selectOptions={selectOptions}
                    />
                );
                break;
            case 'datepicker':
                field = (
                    <FormElement.DatePickerField
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break;
            case 'timerange':
                field = (
                    <FormElement.TimeRangeField
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break;
            case 'checkbox':
                field = (
                    <FormElement.CheckboxGroup
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break;
            case 'radio':
                field = (
                    <FormElement.RadioButtonGroup
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break;
            case 'file':
                field = (
                    <FormElement.FileUploadField
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break
            case 'profile':
                field = (
                    <FormElement.ProfilePictureUploadField
                        element={item}
                        inputOptions={inputOptions}
                        isUpdate={true}
                    />
                );
                break
            case 'grouping':
                field = (
                    <div className="flex w-full text-base font-semibold border-b border-default-300 pb-3">
                        <label>{item.options.label}</label>
                        {hasRemoveGrouping && (
                            <Button
                                type="button"
                                className="ml-auto border-warning/50 text-default-600 h-7 text-[11px] font-normal px-2"
                                variant="outline"
                                color="warning"
                                onClick={func.removeGrouping}
                            >
                                <Icon icon="heroicons:minus" className="w-3.5 h-3.5 ltr:mr-0.5 rtl:ml-0.5" />
                                Hapus Periode
                            </Button>
                        )}
                    </div>
                );
                break;

            default:
                field = null;
        }

        if (item?.options?.type === "hidden") {
            return field
        }

        return (
            <div key={item?.options?.name} className="w-full group mb-2">
                {field}
            </div>
        );
    };

    const colSpanMap = {
        1: 'col-span-12',
        2: 'col-span-12 md:col-span-6',
        3: 'col-span-12 md:col-span-4',
        4: 'col-span-12 md:col-span-3',
        6: 'col-span-12 md:col-span-2',
        12: 'col-span-12 md:col-span-1'
    };


    const viewWizard = () => {
        const [activeStep, setActiveStep] = React.useState(0);

        const steps = formData?.format?.steps ?? null
        const stepsLength = steps?.length ?? 0

        const isStepOptional = (step) => {
            return step === 1;
        };

        const handleNext = () => {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        };

        const handleBack = () => {
            setActiveStep((prevActiveStep) => prevActiveStep - 1);
        };

        const handleReset = () => {
            setActiveStep(0);
        };

        const isTablet = useMediaQuery("(max-width: 1024px)");

        return (
            <React.Fragment>
                <div className="max-h-[60vh] overflow-y-auto p-5">

                    <div className="mt-4">
                        <Stepper current={activeStep} direction={isTablet && "vertical"}>
                            {
                                Object.entries(steps ?? {}).map(([keyS, step]) => {
                                    const stepKeys = step.groups
                                        ? step.groups.flatMap(g => g.keys)
                                        : step.keys;

                                    const hasError = stepKeys.some(k => !!isVarParams.errors?.[k]);

                                    const labelProps = {};
                                    if (isStepOptional(keyS)) {
                                        labelProps.optional = (
                                            <StepLabel variant="caption">Optional98y87998asfasdfsafsad</StepLabel>
                                        );
                                    }

                                    if (hasError) {
                                        labelProps.optional = (
                                            <StepLabel className="text-destructive">Alert message</StepLabel>
                                        );

                                        labelProps.error = true;
                                    }

                                    return (
                                        <Step
                                            key={keyS}
                                            status={hasError ? "error" : "default"}
                                            icon={hasError ? <Icon icon="humbleicons:times" className="text-red-500 w-5 h-5" /> : undefined}
                                        >
                                            <StepLabel {...labelProps}>
                                                {step.label}
                                                {hasError && (
                                                    <span className="ml-1 text-destructive">*</span>
                                                )}
                                            </StepLabel>
                                        </Step>
                                    );
                                })
                            }
                        </Stepper>

                        {activeStep === stepsLength ? (
                            <React.Fragment>
                                <div className="mt-2 mb-2 font-semibold text-center">
                                    All steps completed - you&apos;re finished
                                </div>
                                <div className="flex pt-2">
                                    <div className=" flex-1" />
                                    <Button
                                        size="xs"
                                        variant="outline"
                                        color="destructive"
                                        className="cursor-pointer"
                                        onClick={handleReset}
                                    >
                                        Reset
                                    </Button>
                                </div>
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <div key={"active-segment"}>
                                    {
                                        Object.entries(steps ?? {}).map(([ind, step]) => {
                                            return (
                                                <div key={`div-group-${ind}`}>
                                                    {activeStep === Number(ind) && (
                                                        <>
                                                            <div className="mb-4 mt-6">
                                                                <h4 className="text-sm font-medium text-default-600">
                                                                    {step.title}
                                                                </h4>
                                                                <p className="text-xs text-default-600 mt-1">
                                                                    {step.subtitle}
                                                                </p>
                                                            </div>
                                                            <div className="grid grid-cols-12 gap-x-[20px] gap-y-3">
                                                                {step.keys.map((key, inds) => {
                                                                    const item = formData.items[key]
                                                                    if (!item) return null;

                                                                    if (item?.options?.type === 'hidden') {
                                                                        return renderFormFields(item, inputOptions, selectOptions)
                                                                    }

                                                                    return (
                                                                        <div key={`div-group-row-${ind}-${inds}`} className={colSpanMap[item.col] ?? 'col-span-12'}>
                                                                            {renderFormFields(item, inputOptions, selectOptions)}
                                                                        </div>
                                                                    )
                                                                })}
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </React.Fragment>
                        )}
                    </div>
                </div>
                <div className="flex justify-center gap-4 border-t-2 p-4">
                    <Button
                        type="button"
                        size="xs"
                        variant="outline"
                        color="secondary"
                        className={cn("cursor-pointer", {
                            hidden: activeStep === 0,
                        })}
                        onClick={handleBack}
                    >
                        <Icon icon="ci:chevron-left-duo" width="24" height="24" className="me-1" />
                        Prev
                    </Button>

                    <div className="flex-1" />

                    <div className="flex gap-2">
                        {closeButton && (
                            <DialogClose asChild>
                                <Button
                                    type="button"
                                    size="xs"
                                    color="destructive"
                                    variant="soft"
                                    className="min-w-[120px]"
                                >
                                    Cancel
                                </Button>
                            </DialogClose>
                        )}
                        {activeStep === stepsLength - 1 ? (
                            <Button
                                type="submit"   // form submit di step terakhir
                                size="xs"
                                variant="solid"
                                color="primary"
                                className="cursor-pointer min-w-[120px]"
                            >
                                {submitText}
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                size="xs"
                                variant="outline"
                                color="info"
                                className="cursor-pointer min-w-[120px]"
                                onClick={handleNext}
                                disabled={disableNext}
                            >
                                <Icon icon="ci:chevron-right-duo" width="24" height="24" className="ms-1" />
                                Next
                            </Button>
                        )}
                    </div>
                </div>
            </React.Fragment>
        )
    }

    const viewTabs = () => {
        const steps = formData?.format?.steps ?? {};
        const stepEntries = Object.entries(steps);
        const [activeStep, setActiveStep] = useState(stepEntries[0]?.[1]?.label ?? "");
        const [maxStepReached, setMaxStepReached] = useState(0); // <--- state baru untuk tracking wizard

        const currentIndex = stepEntries.findIndex(([_, step]) => step.label === activeStep);

        const handleNext = () => {
            if (currentIndex < stepEntries.length - 1) {
                const nextIndex = currentIndex + 1;
                setActiveStep(stepEntries[nextIndex][1].label);
                setMaxStepReached((prev) => Math.max(prev, nextIndex)); // <--- unlock step berikutnya
            }
        };

        const handlePrev = () => {
            if (currentIndex > 0) {
                const prevIndex = currentIndex - 1;
                setActiveStep(stepEntries[prevIndex][1].label);
            }
        };

        const tabsClassName = `flex-1 text-center capitalize data-[state=active]:shadow-none data-[state=active]:bg-transparent data-[state=active]:text-primary transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:-bottom-[2px] before:h-[2px] before:-translate-x-1/2 before:w-0 data-[state=active]:before:bg-primary data-[state=active]:before:w-full`;

        return (
            <Tabs
                value={activeStep}
                onValueChange={(val) => {
                    const index = stepEntries.findIndex(([_, s]) => s.label === val);
                    if (!withDisableTabs || index <= maxStepReached) {
                        setActiveStep(val);
                    }
                }}
                className="w-full"
            >
                <TabsList className="flex w-full bg-transparent p-2 border-b-2 rounded-none overflow-y-auto whitespace-nowrap scrollbar-thin">

                    {stepEntries.map(([keyS, step], stepIdx) => {
                        const stepKeys = step.groups ? step.groups.flatMap(g => g.keys) : step.keys;
                        const hasError = stepKeys.some(k => !!isVarParams.errors?.[k]);

                        const disabled = withDisableTabs ? stepIdx > maxStepReached : disableNext;

                        return (
                            <TabsTrigger
                                key={keyS}
                                value={step.label}
                                disabled={disabled}
                                className={cn(tabsClassName, hasError && "text-destructive")}
                            >
                                {step?.icon && <Icon icon={step.icon} className="h-5 w-5 mr-2" />}
                                {step.title}
                                {hasError && <span className="ml-1 text-destructive">*</span>}
                            </TabsTrigger>
                        );
                    })}
                </TabsList>

                {stepEntries.map(([ind, step], stepIdx) => (
                    <TabsContent key={ind} value={step.label}>
                        <div className="grid grid-cols-12 gap-x-[20px] gap-y-3 p-5">
                            {step?.groups ? (
                                step.groups.map((group, groupIndex) => (
                                    <React.Fragment key={`group-${groupIndex}`}>
                                        <div className="col-span-6 md:col-span-12">
                                            <h4 className="text-base font-bold mb-2 uppercase">{group.label}</h4>
                                        </div>
                                        {group.keys.map((groupKey, indGK) => {
                                            const itemGroup = formData.items[groupKey];
                                            if (!itemGroup) return null;

                                            if (!itemGroup?.visibility && itemGroup?.visibility === false) {
                                                return ''
                                            }
                                            if (itemGroup?.options?.type === "hidden") {
                                                return renderFormFields(itemGroup, inputOptions, selectOptions);
                                            }

                                            return (
                                                <div
                                                    key={`div-group-row-${ind}-${indGK}`}
                                                    className={colSpanMap[itemGroup.col] ?? "col-span-12"}
                                                >
                                                    {renderFormFields(itemGroup, inputOptions, selectOptions)}
                                                </div>
                                            );
                                        })}

                                        {groupIndex !== step.groups.length - 1 && (
                                            <div className="relative border-b-2 border-default-300 col-span-12 mb-4 mt-2
                                                after:content-[''] after:absolute after:left-0 after:right-0 
                                                after:bottom-[-5px] after:border-b after:border-gray-300">
                                            </div>
                                        )}
                                    </React.Fragment>
                                ))
                            ) : (
                                step.keys.map((key, inds) => {
                                    const item = formData.items[key];
                                    if (!item) return null;

                                    if (item?.options?.type === "hidden") {
                                        return renderFormFields(item, inputOptions, selectOptions);
                                    }
                                    return (
                                        <div
                                            key={`div-group-row-${ind}-${inds}`}
                                            className={colSpanMap[item.col] ?? "col-span-12"}
                                        >
                                            {renderFormFields(item, inputOptions, selectOptions)}
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <div className="flex justify-center gap-4 border-t-2 p-4">
                            {stepIdx > 0 && (
                                <Button type="button" size="xs" variant="outline" color="secondary" className="cursor-pointer min-w-[120px]" onClick={handlePrev}>
                                    <Icon icon="ci:chevron-left-duo" width="24" height="24" className="me-1" /> Prev
                                </Button>
                            )}

                            <div className="flex-1" />

                            <div className="flex gap-2">
                                {closeButton && (
                                    <DialogClose asChild>
                                        <Button type="button" size="xs" color="destructive" variant="soft" className="min-w-[120px]">
                                            Cancel
                                        </Button>
                                    </DialogClose>
                                )}

                                {stepIdx < stepEntries.length - 1 ? (
                                    <Button type="button" size="xs" variant="outline" color="info" className="cursor-pointer min-w-[120px]" onClick={handleNext} disabled={disableNext}>
                                        Next <Icon icon="ci:chevron-right-duo" width="24" height="24" className="ms-1" />
                                    </Button>
                                ) : (
                                    <Button type="submit" className="cursor-pointer min-w-[120px]" size="xs">{submitText}</Button>
                                )}
                            </div>
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        );
    };

    return (
        <div className="-mt-2">
            {formData?.format?.view === 'wizard' ? (
                viewWizard()
            ) : formData?.format?.view === "tabs" ? (
                viewTabs()
            ) : (
                <React.Fragment>
                    <div className={cn("max-h-[60vh] p-5 overflow-y-auto", className)}>
                        <div className="grid grid-cols-12 gap-x-[20px] gap-y-3">
                            {Object.entries(formData.items).map(([key, item]) => {
                                if (item?.options?.type === 'hidden') {
                                    return renderFormFields(item, inputOptions, selectOptions)
                                }

                                let rowSpan = ""
                                if (item?.type === 'profile') rowSpan = "row-span-2"
                                return (
                                    <div
                                        key={`div-default-row-${key}`}
                                        className={cn(colSpanMap[item.col] ?? "col-span-12", rowSpan)}
                                    >
                                        {renderFormFields(item, inputOptions, selectOptions)}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                    <div className="flex justify-center gap-4 border-t-2 p-4">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                size="xs"
                                color="destructive"
                                variant="soft"
                                className="min-w-[120px]"
                            >
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            size="xs"
                            variant="solid"
                            color="primary"
                            className="cursor-pointer min-w-[120px]"
                        >
                            {submitText}
                        </Button>
                    </div>
                </React.Fragment>
            )
            }

        </div >
    )
});

export {
    FormModal
}