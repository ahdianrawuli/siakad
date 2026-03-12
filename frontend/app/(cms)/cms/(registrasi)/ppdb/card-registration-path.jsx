"use client";

import { Fragment, useEffect, useState } from "react";

import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { showToast } from "@/components/customize/toast";

import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

import InputRegistrationPathModal from "./components/modal/input-registration-path.jsx";
import Schools from "@api/schools";

import { useLoadingStore } from "@/store";

export default function SchoolRegistrationPath({
    school
}) {
    const [dataRegistrationPath, setDataRegistrationPath] = useState([]);
    const [modalRegistrationPathOpen, setModalOpenRegistrationPathOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedRegistrationPath, setSelectedRegistrationPath] = useState(null);

    const { setLoading } = useLoadingStore();

    const getRegistrationPath = async () => {
        try {
            const response = await Schools.registration.path.lists();

            setDataRegistrationPath(response?.data ?? []);
        } catch (error) {
            console.error("Failed to fetch registration path:", error);
        }
    };

    useEffect(() => {
        getRegistrationPath();
    }, []);

    const onCloseModal = () => {
        setModalOpenRegistrationPathOpen(false);
        setSelectedRegistrationPath(null);
    }

    const onEditRegistrationPath = (path) => {
        setSelectedRegistrationPath(path);
        setModalOpenRegistrationPathOpen(true);
        setIsEdit(true);
    }

    const handleCheckboxChange = async (path, checked) => {
        setLoading(true);

        try {
            const response = await Schools.registration.path.update(path?.id, {
                name: path?.name,
                code: path?.code,
                status: checked ? 'ACTIVE' : 'INACTIVE'
            })

            if (response?.success) {
                setDataRegistrationPath(prev =>
                    prev.map(p =>
                        p.id === path.id
                            ? { ...p, status: checked ? 'ACTIVE' : 'INACTIVE' }
                            : p
                    )
                );

                showToast("success", `Sukses memperbarui status Jalur Pendaftaran menjadi ${checked ? "Aktif" : "Tidak Aktif"}`, 1500);

                setLoading(false);
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Fragment>
            <CardHeader className="flex-row items-center border-none mb-0">
                <CardTitle className="flex-1">Jalur Pendaftaran</CardTitle>
                <Button
                    onClick={() => {
                        setModalOpenRegistrationPathOpen(true)
                        setIsEdit(false);
                    }}
                    className="flex-none h-9 text-xs font-medium ml-2"
                    variant="outline"
                    color="primary"
                >
                    <Icon
                        icon="heroicons:plus"
                        className="w-3.5 h-3.5 ltr:mr-0.5 rtl:ml-0.5"
                    />
                    Tambah Jalur Pendaftaran
                </Button>
            </CardHeader>
            <CardContent className="mt-2">
                <div className="space-y-4">
                    <div className="col-span-1 grid grid-cols-4 gap-y-8 gap-x-4">
                        {dataRegistrationPath.map((path) => {
                            const isChecked = path.status === 'ACTIVE';

                            return (
                                <div key={`div-path-${path.id}`} className="text-base font-medium col-span flex flex-row">
                                    <Checkbox
                                        id={`path-item-${path.id}`}
                                        checked={isChecked}
                                        onCheckedChange={(checked) =>
                                            handleCheckboxChange(path, checked)
                                        }
                                    />
                                    <label
                                        htmlFor={`path-item-${path.id}`}
                                        className="text-gray-700 cursor-pointer ms-2"
                                    >
                                        {path.name} ({path.code})
                                    </label>
                                    <div className="">
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger
                                                    onClick={() => onEditRegistrationPath(path)}
                                                    className="flex flex-row text-sm items-center ml-4 cursor-pointer border border-info rounded-md px-2 py-0.5 hover:bg-info/40 hover:text-gray-600 transition-colors"
                                                >
                                                    <Icon icon="mingcute:edit-2-line" className="h-4 w-4 mr-2" />
                                                    <span>Edit</span>
                                                </TooltipTrigger>
                                                <TooltipContent color="info">
                                                    <p>Edit Jalur Pendaftaran</p>
                                                    <TooltipArrow className={`fill-info`} />
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </CardContent>
            <InputRegistrationPathModal
                isOpen={modalRegistrationPathOpen}
                isEdit={isEdit}
                onCloseModal={onCloseModal}
                schoolDetail={school}
                Schools={Schools}
                data={selectedRegistrationPath}
                onSubmit={getRegistrationPath}
                showToast={showToast}
            />
        </Fragment>
    );
}