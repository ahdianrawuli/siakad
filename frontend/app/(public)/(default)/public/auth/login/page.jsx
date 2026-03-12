"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { jwtDecode } from "jwt-decode";

import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

import schoolLogo from "@/public/images/logo/logo-parabek.png"

import { Icon } from "@iconify/react";
import { Checkbox } from "@/components/ui/checkbox";
import { formatPhoneNumber } from "@/lib/utils"
import jwt from "jsonwebtoken";

import Users from "@api/users";
import { userPublicAuthStore } from "@/store/public.auth.store";
import { useLoadingStore } from "@/store";

const schema = z.object({
    identifier: z.string({ message: "User ID harus diisi." }),
    password: z.string().min(4, { message: "Password harus minimal 6 karakter." }),
});
import { useMediaQuery } from "@/hooks/use-media-query";

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET || "rahasia_super";

const LogInForm = () => {
    const [isPending, startTransition] = React.useTransition();
    const [passwordType, setPasswordType] = React.useState("password");
    const isDesktop2xl = useMediaQuery("(max-width: 1530px)");
    const { setAuth } = userPublicAuthStore();
    const { isLoading, setLoading } = useLoadingStore();

    const togglePasswordType = () => {
        if (passwordType === "text") {
            setPasswordType("password");
        } else if (passwordType === "password") {
            setPasswordType("text");
        }
    };
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
        mode: "all",
    });

    const onSubmit = (data) => {
        startTransition(async () => {
            // setLoading(true)
            try {
                const response = await Users.auth.login({
                    identifier: data.identifier,
                    password: data.password,
                    source: 'PUBLIC'
                });

                if (
                    response?.success &&
                    response?.data?.access_token &&
                    response?.data?.refresh_token
                ) {
                    await fetch("/api/auth/set-token", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            access_token: response.data.access_token,
                            refresh_token: response.data.refresh_token,
                            source: 'public'
                        }),
                        credentials: "include"
                    });

                    const accessToken = response?.data?.access_token;
                    const refreshToken = response?.data?.refresh_token;

                    const decoded = jwtDecode(accessToken);
                    const user = decoded?.data || null;

                    const expiresIn = decoded?.exp
                        ? decoded.exp - Math.floor(Date.now() / 1000) // detik
                        : 3600;

                    setAuth({
                        user,
                        accessToken,
                        refreshToken,
                        expiresIn,
                    });

                    toast.success("Login Successful");
                    reset();
                    window.location.assign("/public/student/progress");
                } else if (!response?.success) {
                    toast.error(response.message || "Login failed. Please try again.", { duration: 1500 });
                    setTimeout(() => {
                        setLoading(false)
                    }, 1500)
                } else {
                    toast.error(response.message || "Login failed. Please try again.");
                }
            } catch (err) {
                console.error(err)
                toast.error("Login failed. Please try again.");
            }
        })
    };
    return (
        <div className="flex flex-col">
            <div className="w-full max-w-3xl mx-auto bg-card rounded-lg align-center p-10 my-10">
                <div className="flex flex-col">
                    <div className="inline-block mx-auto text-center">
                        <Image
                            src={schoolLogo}
                            alt="Logo"
                            className="mx-auto w-[82px] h-[102px] object-contain"
                            priority={true}
                        />
                        <div className="w-full py-2">
                            <span className="block font-semibold text-gray-500 xl:text-lg/8 lg:text-base/6 sm:text-md/4 text-sm/4">PONDOK PESANTREN</span>
                            <span className="block text-[#00923f] font-semibold xl:text-2xl lg:text-xl sm:text-md text-base">SUMATERA THAWALIB PARABEK</span>
                            <span className="block font-medium text-gray-500 xl:text-lg/8 lg:text-base/6 sm:text-md/4 text-sm/4">Bukittinggi Agam</span>
                        </div>
                    </div>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="mt-5 2xl:mt-7">
                    <div>
                        <Label htmlFor="identifier" className="mb-2 font-medium text-default-600">
                            User ID
                        </Label>
                        <Input
                            disabled={isPending}
                            {...register("identifier")}
                            type="text"
                            id="identifier"
                            placeholder="Masukkan User ID"
                            className={cn("", {
                                "border-destructive": errors.identifier,
                            })}
                            size={!isDesktop2xl ? "xl" : "lg"}
                        />
                    </div>
                    {errors.identifier && (
                        <div className=" text-destructive mt-2">{errors.identifier.message}</div>
                    )}

                    <div className="mt-3.5">
                        <Label
                            htmlFor="password"
                            className="mb-2 font-medium text-default-600"
                        >
                            Password{" "}
                        </Label>
                        <div className="relative">
                            <Input
                                disabled={isPending}
                                {...register("password")}
                                type={passwordType}
                                id="password"
                                className="peer "
                                size={!isDesktop2xl ? "xl" : "lg"}
                                placeholder="Masukkan Password Anda"
                            />

                            <div
                                className="absolute top-1/2 -translate-y-1/2 ltr:right-4 rtl:left-4 cursor-pointer"
                                onClick={togglePasswordType}
                            >
                                {passwordType === "password" ? (
                                    <Icon
                                        icon="heroicons:eye"
                                        className="w-5 h-5 text-default-400"
                                    />
                                ) : (
                                    <Icon
                                        icon="heroicons:eye-slash"
                                        className="w-5 h-5 text-default-400"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                    {errors.password && (
                        <div className=" text-destructive mt-2">
                            {errors.password.message}
                        </div>
                    )}

                    <Button
                        className="w-full mt-10"
                        color="success"
                        disabled={isPending}
                        size={!isDesktop2xl ? "lg" : "md"}
                    >
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isPending ? "LOADING..." : "LOGIN"}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default LogInForm;
