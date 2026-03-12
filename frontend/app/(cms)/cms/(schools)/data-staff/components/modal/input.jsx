"use client";
import React, { useEffect, useState, useRef } from "react";

import {
    FormModal
} from "@/components/customize/form-modal"

import { useLoadingStore } from "@/store";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,

} from "@/components/ui/dialog";
import { X } from "lucide-react";
import FormElement from "@/components/customize/form-element";
import CreateFormData from "../form-data";

import { showToast } from "@/components/customize/toast";
import Schools from "@api/schools";
import Users from "@api/users";

export default function InputModal({
    isOpen,
    isEdit,
    onClose,
    school,
    data,
    fetchData
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = useState(() => CreateFormData(data));
    useEffect(() => {
        if (data) {
            const transformed = CreateFormData(data)
            setFormData(transformed);
        }
    }, [data]);

    const getRoles = async () => {
        try {
            const response = await Users.role.lists({ limit: 100, page: 1 });

            if (response.success) {
                const rolesOptions = response?.data?.item?.map((roles) => ({
                    label: roles.name,
                    value: roles.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        role_id: {
                            ...prev.items.role_id,
                            selectOptions: rolesOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data role");
            }
        } catch (error) {
            console.error("Error fetching roles:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data role");
        }
    };

    const getStaffPosition = async () => {
        try {
            const response = await Schools.staff.position.lists();

            if (response.success) {
                const positionOptions = response?.data?.item?.map((position) => ({
                    label: position.position,
                    value: position.id
                })) || [];

                setFormData((prev) => ({
                    ...prev,
                    items: {
                        ...prev.items,
                        position_id: {
                            ...prev.items.position_id,
                            selectOptions: positionOptions
                        }
                    }
                }));
            } else {
                showToast("error", "Gagal mengambil data posisi staff");
            }
        } catch (error) {
            console.error("Error fetching roles:", error);
            showToast("error", "Terjadi kesalahan saat mengambil data staff position");
        }
    }

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getRoles();
            getStaffPosition();
        }
    }, [isOpen]);


    const handleSubmit = async (e) => {
        setLoading(true)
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

            const payload = {}

            Object.entries(formData.items).forEach(([key, item]) => {
                const name = item?.options?.name || key;
                if (item?.value !== undefined && item?.value !== null && item?.value !== "") {
                    if (["position_id", "role_id"].includes(name)) {
                        payload[name] = Number(item.value);
                    } else {
                        payload[name] = item.value;
                    }
                }
            });
            payload.school_id = school?.id || "0"

            let response = {}
            let toastMessage = '';
            if (!isEdit) {
                response = await Schools.staff.create(payload)
                toastMessage = 'Berhasil menambahkan Staff'
            } else {
                response = await Schools.staff.update(data.id, payload)
                toastMessage = 'Berhasil merubah data Staff'
            }

            if (response.success === true) {
                showToast("success", toastMessage, 1500);
                setTimeout(() => {
                    fetchData();
                    onClose();
                }, 500)
            } else {
                showToast("error", response.message);
            }

            setTimeout(() => {
                setLoading(false)
            }, 500)
        } catch (error) {
            console.error(error);
        }
    }

    const isVarParams = {
        isSubmitting: isSubmitting,
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    return (
        <>
            {isOpen && (
                <Dialog open={open} onOpenChange={onClose}>
                    <DialogContent hiddenCloseIcon size="6xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Data Staff</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {isEdit ? "Edit Data Staff" : "Tambah Data Staff"}
                                </DialogDescription>
                            </div>
                            <DialogClose asChild>
                                <div
                                    type="button"
                                    size="icon"
                                    className="w-7 h-7 bg-transparent hover:bg-transparent cursor-pointer"
                                >
                                    <X className="w-5 h-5 text-default-900" />
                                </div>
                            </DialogClose>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <FormModal formData={formData} isVarParams={isVarParams} closeButton={true} />
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}