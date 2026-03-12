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

    useEffect(() => {
        if (!isOpen) {
            setFormData(CreateFormData(null));
            setErrors({});
        } else {
            getRoles();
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

            const payload = {
                role_id: formData.items?.role_id?.value
            }

            let response = {}
            let toastMessage = '';
            if (!isEdit) {
                response = await Users.create(payload)
                toastMessage = 'Berhasil menambahkan User'
            } else {
                response = await Users.update(data.id, payload)
                toastMessage = 'Berhasil merubah data User'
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
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    return (
        <>
            {isOpen && (
                <Dialog open={open} onOpenChange={onClose}>
                    <DialogContent hiddenCloseIcon size="3xl" onInteractOutside={(e) => e.preventDefault()} className="z-[8881]">
                        <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                            <div className="flex flex-col">
                                <DialogTitle className="text-default-900">Data User</DialogTitle>
                                <DialogDescription className="text-sm text-gray-500 mt-1">
                                    {isEdit ? "Edit Role User" : "Tambah Data Staff"}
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