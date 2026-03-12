"use client";
import React, { useEffect, useState, useRef } from "react";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import FormElement from "@/components/customize/form-element";
import { showToast } from "@/components/customize/toast";
import StudentBulkPicker from "../bulk-student"

import { useLoadingStore } from "@/store";

import Schools from "@api/schools.js";
import Students from "@api/students.js";

export default function StudentListsRoom({ isOpen, onClose, room }) {
    if (!room) return null;

    const students = room?.dormitory_room_students || [];

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const { setLoading } = useLoadingStore();

    const [formData, setFormData] = React.useState({
        items: {
            students: {
                type: "custom",
                selectOptions: [],
                required: true,
                value: [],
                options: {
                    name: "student",
                    label: "Nama Siswa",
                    placeholder: "Pilih Siswa",
                },
            }
        }
    });

    const inputRefs = useRef({});

    const isVarParams = {
        isSubmitting: isSubmitting,
        errors: errors,
        setErrors: setErrors,
        setFormData: setFormData
    }

    const selectOptions = {
        formData: formData,
        inputRefs: inputRefs,
        useState: useState,
        useEffect: useEffect,
        isSubmitting: isSubmitting && false,
        errors: errors,
        setErrors: setErrors,
        onFormDataChange: setFormData,
        setLoading: setLoading
    }

    const [studentsOptions, setStudentsOptions] = useState([]);

    const getStudents = async () => {
        const res = await Students.lists({
            limit: 1000,
            status: "ACTIVE",
            dormitory_room_id: "NULL"
        });

        if (res.success) {
            setStudentsOptions(res.data.item.map(s => ({
                label: s.name,
                value: s.id
            })));
        }
    };

    useEffect(() => {
        if (isOpen) getStudents();
    }, [isOpen]);

    // --- Submit (Save) handler ---
    const handleSubmit = async () => {
        const ids = formData.items.students.value;
        if (!ids.length) return showToast("warning", "Siswa belum dipilih!");

        setLoading(true);

        const res = await Schools.dormitory.student.add({
            dormitory_room_id: room.id,
            student_id: ids
        });

        if (res.success) showToast("success", "Siswa berhasil dimasukkan");
        else showToast("error", res.message);

        setLoading(false);
        window.location.reload();
    };


    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent size="4xl" >
                <DialogHeader className="flex-row justify-between items-center p-4 border-b-2">
                    <div className="flex flex-col">
                        <DialogTitle> Kamar {room.name}</DialogTitle>
                        <DialogDescription className="text-sm text-gray-500 mt-1">
                            Daftar Siswa
                        </DialogDescription>
                    </div>
                </DialogHeader>

                {/* Form Tambah Siswa */}
                <div className="flex items-end gap-3 pb-3 px-5 border-b">
                    <div className="flex-1">
                        <div className="px-5 py-3">
                            <StudentBulkPicker
                                students={studentsOptions}
                                value={formData.items.students.value}
                                onChange={(value) =>
                                    setFormData(prev => ({
                                        ...prev,
                                        items: {
                                            students: { ...prev.items.students, value }
                                        }
                                    }))
                                }
                            />
                        </div>
                    </div>
                </div>

                {students.length > 0 ? (
                    <div className="h-[300px] sm:h-[450px] max-h-[30vh] overflow-y-auto py-2 px-5">
                        <Table className="border-b border-gray-300">
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">#</TableHead>
                                    <TableHead className="text-center" >Nama Siswa</TableHead>
                                    <TableHead className="text-center" >NISN</TableHead>
                                    <TableHead className="text-center" >Kelas</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {students.map((s, index) => (
                                    <TableRow key={s.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell className="text-center">{s.student_name}</TableCell>
                                        <TableCell className="text-center">{s.student_nisn}</TableCell>
                                        <TableCell className="text-center">{s.student_class}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <p className="text-gray-500 text-sm text-center mt-3 italic py-2 px-5">
                        Belum ada siswa di kamar ini.
                    </p>
                )}

                <div className="flex justify-end gap-4 p-4 border-t-2">
                    <DialogClose asChild>
                        <Button
                            color="destructive"
                            className="min-w-[136px]"
                            onClick={onClose}
                        >
                            Close
                        </Button>
                    </DialogClose>
                    <Button
                        variant="default"
                        className="min-w-[120px]"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <Icon icon="line-md:loading-loop" className="mr-2" />
                                Menyimpan...
                            </>
                        ) : (
                            <>
                                <Icon icon="mdi:content-save" className="mr-2" />
                                Simpan
                            </>
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog >
    );
}
