"use client";
import React, { useEffect, useState, useTransition, useRef } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), { ssr: false });
import Link from "next/link";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { SiteLogo } from "@/components/svg";

import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";

import { userAuthStore } from "@/store/auth.store";
import { useLoadingStore } from "@/store";

import { useMediaQuery } from "@/hooks/use-media-query";

import Schools from "@api/schools"
import Users from "@api/users";

const schema = z.object({
    identifier: z.string({ message: "Nomor Handphone / Username harus diisi." }),
    password: z.string().min(6, { message: "Password harus minimal 6 karakter." }),
    school_id: z.string({ message: "Unit pendidikan harus dipilih." }),
});

const decodeJwt = (token) => {
    try {
        return JSON.parse(atob(token.split(".")[1]));
    } catch (e) {
        console.error("Invalid JWT", e);
        return null;
    }
};

const LogInForm = () => {
    const [isPending, startTransition] = useTransition();
    const [passwordType, setPasswordType] = useState("password");
    const isDesktop2xl = useMediaQuery("(max-width: 1530px)");
    const [schoolsOptions, setSchoolOptions] = useState([])
    const [loadingPage, setLoadingPage] = useState(true);
    const { setLoading } = useLoadingStore();
    const { setAuth } = userAuthStore();

    const togglePasswordType = () => {
        setPasswordType(passwordType === "password" ? "text" : "password");
    };

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
        mode: "all",
    });

    const getSchoolListsByFoundation = async () => {
        const foundationId = process.env.NEXT_PUBLIC_FOUNDATION_UUID

        const response = await Schools.lists.byFoundation(foundationId)
        if (response.success) {
            let schools = response?.data?.item.map((school) => ({
                label: school?.school_name,
                value: school.id
            }))

            setSchoolOptions(schools)
        }
    }

    useEffect(() => {
        const fetchAll = async () => {
            await getSchoolListsByFoundation();
            setLoadingPage(false);
        };

        fetchAll()
    }, [])

    const onSubmit = (data) => {
        startTransition(async () => {
            try {
                setLoading(true)
                const response = await Users.auth.login({
                    identifier: data.identifier,
                    password: data.password,
                    school_id: data.school_id,
                    source: 'CMS'
                });

                if (response?.success && response?.data?.access_token && response?.data?.refresh_token) {
                    await fetch("/api/auth/set-token", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            access_token: response.data.access_token,
                            refresh_token: response.data.refresh_token,
                        }),
                        credentials: "include",
                    });

                    const decoded = decodeJwt(response.data.access_token);
                    const expiresIn = decoded?.exp
                        ? decoded.exp - Math.floor(Date.now() / 1000)
                        : 3600;

                    setAuth({
                        user: decoded.data,
                        accessToken: response.data.access_token,
                        refreshToken: response.data.refresh_token,
                        expiresIn,
                    });

                    toast.success("Login Successful");
                    reset();
                    window.location.assign("/cms/dashboard");
                } else {
                    toast.error(response?.message || "Login failed. Please try again.");
                    setLoading(false)
                }
            } catch (err) {
                toast.error("Login failed. Please try again.");
            }
        });
    };

    return (
        <div className="w-full py-10">
            <Link href="/cms/dashboard" className="inline-block">
                <SiteLogo className="h-10 w-10 2xl:w-14 2xl:h-14 text-primary" />
            </Link>
            <div className="2xl:mt-8 mt-6 2xl:text-3xl text-2xl font-bold text-default-900">
                Hey, Hello 👋
            </div>
            <div className="2xl:text-lg text-base text-default-600 2xl:mt-2 leading-6">
                Enter the information you entered while registering
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 2xl:mt-7">
                {/* SELECT FIELD */}
                <div className="mt-3.5">
                    <Label htmlFor="school_id" className="mb-2 font-semibold text-default-600">
                        Unit Pendidikan{" "}
                    </Label>
                    <div className="relative w-full h-[40px]">
                        <div className={`absolute inset-0 transition-opacity duration-500 ${loadingPage ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                            <Skeleton className="w-full h-full" />
                        </div>

                        <div className={`absolute inset-0 transition-opacity duration-500 ${!loadingPage ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                            <Select
                                instanceId="school_id"
                                inputId="school_id"
                                className={cn(
                                    "focus:outline-none focus:ring-0 peer text-gray-600 disabled:text-gray-400 relative read-only:bg-gray-200",
                                    errors.school_id ? "border-red-400" : "border-gray-300"
                                )}
                                isDisabled={isPending}
                                placeholder="Pilih Unit Pendidikan"
                                options={schoolsOptions}
                                onChange={(selected) =>
                                    setValue("school_id", selected?.value, { shouldValidate: true })
                                }
                                styles={{
                                    control: (base, state) => ({
                                        ...base,
                                        minHeight: "40px",
                                        height: "40px",
                                        borderWidth: "1px",
                                        borderColor: errors.school_id
                                            ? "#f87171"
                                            : state.isFocused
                                                ? "#2563eb"
                                                : "#ced4da",
                                        boxShadow: "none",
                                    }),
                                }}
                            />
                        </div>
                    </div>
                    {errors.school_id && (
                        <div className=" text-destructive mt-2">{errors.school_id.message}</div>
                    )}
                </div>

                <div className="mt-3.5">
                    <Label htmlFor="identifier" className="mb-2 font-semibold text-default-600">
                        Username / Nomor Handphone{" "}
                    </Label>
                    <div className="relative w-full h-[40px]">
                        <div className={`absolute inset-0 transition-opacity duration-500 ${loadingPage ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                            <Skeleton className="w-full h-full" />
                        </div>

                        <div className={`absolute inset-0 transition-opacity duration-500 ${!loadingPage ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                            <Input
                                disabled={isPending}
                                {...register("identifier")}
                                type="text"
                                id="identifier"
                                placeholder="Masukkan Nomor Handphone sebagai Username"
                                className={cn(
                                    "focus:outline-none focus:ring-0 focus:border-blue-600 peer text-gray-600 disabled:text-gray-400 read-only:bg-gray-200",
                                    { "border-destructive": errors.identifier }
                                )}
                                size="lg"
                                radius="sm"
                            />
                        </div>
                    </div>
                    {errors.identifier && (
                        <div className=" text-destructive mt-2">{errors.identifier.message}</div>
                    )}
                </div>

                {/* PASSWORD */}
                <div className="mt-3.5">
                    <Label htmlFor="password" className="mb-2 font-semibold text-default-600">
                        Password{" "}
                    </Label>
                    <div className="relative w-full h-[40px]">
                        <div className={`absolute inset-0 transition-opacity duration-500 ${loadingPage ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                            <Skeleton className="w-full h-full" />
                        </div>

                        <div className={`absolute inset-0 transition-opacity duration-500 ${!loadingPage ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                            <Input
                                disabled={isPending}
                                {...register("password")}
                                type={passwordType}
                                id="password"
                                className="focus:outline-none focus:ring-0 focus:border-blue-600 peer text-gray-600 disabled:text-gray-400 read-only:bg-gray-200"
                                placeholder="Masukkan Password Anda"
                                size="lg"
                                radius="sm"
                            />
                            <div
                                className="absolute top-1/2 -translate-y-1/2 ltr:right-4 rtl:left-4 cursor-pointer"
                                onClick={togglePasswordType}
                            >
                                {passwordType === "password" ? (
                                    <Icon icon="heroicons:eye" className="w-5 h-5 text-default-400" />
                                ) : (
                                    <Icon icon="heroicons:eye-slash" className="w-5 h-5 text-default-400" />
                                )}
                            </div>
                        </div>
                    </div>
                    {errors.password && (
                        <div className=" text-destructive mt-2">{errors.password.message}</div>
                    )}
                </div>

                {/* REMEMBER ME + FORGOT */}
                <div className="mt-5 mb-8 flex flex-wrap gap-2">
                    <div className="flex-1 flex items-center gap-1.5">
                        <Checkbox
                            size="sm"
                            className="border-default-300 mt-[1px]"
                            id="isRemebered"
                            name="isRemebered"
                        />
                        <Label
                            htmlFor="isRemebered"
                            className="text-sm text-default-600 cursor-pointer whitespace-nowrap"
                        >
                            Remember me
                        </Label>
                    </div>
                    <Link href="/auth/forgot" className="flex-none text-sm text-primary">
                        Forget Password?
                    </Link>
                </div>

                {/* SUBMIT BUTTON */}
                <Button className="w-full" disabled={isPending} size={!isDesktop2xl ? "lg" : "md"}>
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isPending ? "Loading..." : "Sign In"}
                </Button>
            </form>
        </div>
    );
};

export default LogInForm;