"use client";
import { useEffect } from "react"

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/customize/toast";

import Users from "@api/users";

export default function ViewCredential({
    open,
    onClose,
    userCredential,
    setLoading
}) {
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState("");
    const [passOtp, setPassOtp] = useState("");

    useEffect(() => {
        if (userCredential?.username) {
            setUsername(userCredential.username);
        } else {
            setUsername("");
        }

        if (userCredential?.password) {
            setPassOtp(userCredential.password);
        } else {
            setPassOtp("");
        }
    }, [userCredential]);


    if (!open) return null;

    const copyText = (text) => {
        if (!text) return;

        navigator.clipboard.writeText(text);
        showToast("success", "Berhasil disalin", 1500);
    };

    const onRegenerate = async () => {
        setLoading(true)
        try {
            const payloadRegenerate = {
                entity: userCredential?.entity,
                school_id: userCredential?.school_id
            }

            if (userCredential?.entity_id) {
                payloadRegenerate["entity_id"] = userCredential?.entity_id
            } else if (userCredential?.studentId) {
                payloadRegenerate["student_id"] = userCredential?.studentId
            }

            const regenerate = await Users.credentials.regenerate(payloadRegenerate)

            if (regenerate?.success) {
                setUsername(regenerate?.data?.username);
                setPassOtp(regenerate?.data?.passotp);
                showToast("success", "Sukses generate ulang password", 1500);
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            } else {
                showToast("error", regenerate.message, 1500)
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }
        } catch (error) {
            showToast("error", "Gagal generate ulang password");
            setLoading(false)
        }
    }

    const handleResendWa = async () => {
        setLoading(true)
        try {
            const resend = await Users.credentials.resendWa({
                student_id: userCredential?.studentId,
                entity: userCredential?.entity,
            })

            if (resend?.success) {
                showToast("success", "Sukses mengirim ulang via WA", 1500)
                setTimeout(() => {
                    window.location.reload();
                }, 1500)
            } else {
                showToast("error", "Gagal mengirim ulang via WA", 1500)
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
            }
        } catch (error) {
            showToast("error", "Gagal mengirim ulang via WA", 1500);
            setLoading(false)
            setTimeout(() => {
                setLoading(false)
            }, 1500)
        }
    }

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60">
            <div className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-lg">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">
                        Akun Login Santri
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground"
                    >
                        <Icon icon="mdi:close" className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                        {userCredential?.studentPhoto ? (
                            <img
                                src={userCredential?.studentPhoto}
                                alt={userCredential?.studentName}
                                className="w-full h-full object-cover rounded-full"
                            />
                        ) : (
                            <Icon
                                icon="mdi:account"
                                className="w-7 h-7 text-primary"
                            />
                        )}
                    </div>
                    <div>
                        <p className="text-muted-foreground">Nama Santri - NISN</p>
                        <p className="font-semibold">{userCredential?.studentName} - {userCredential?.studentNisn}</p>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-4">

                    {/* Username */}
                    <div>
                        <p className="text-sm text-muted-foreground mb-1">
                            Username
                        </p>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 bg-muted rounded px-3 py-2 text-sm">
                                {username !== "" ? username : "-"}
                            </div>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => copyText(username !== "" ? username : "-")}
                            >
                                <Icon icon="mdi:content-copy" />
                            </Button>
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <p className="text-sm text-muted-foreground mb-1">
                            Password
                        </p>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 bg-muted rounded px-3 py-2 text-sm">
                                {showPassword ? passOtp || "-" : "••••••••"}
                            </div>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <Icon
                                    icon={
                                        showPassword
                                            ? "mdi:eye-off"
                                            : "mdi:eye"
                                    }
                                />
                            </Button>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => copyText(passOtp)}
                            >
                                <Icon icon="mdi:content-copy" />
                            </Button>
                        </div>
                    </div>

                    <p className="text-xs text-warning">
                        *Informasi akun ini bersifat internal dan perlu disampaikan secara aman kepada santri.
                    </p>
                </div>

                {/* Footer */}
                <div className="mt-6 flex justify-end">
                    <Button variant="outline" color="warning" onClick={onClose}>
                        Tutup
                    </Button>
                    <Button variant="outline" color="primary" onClick={onRegenerate} className="ms-2">
                        Generate Ulang
                    </Button>
                    <Button variant="outline" color="info" onClick={handleResendWa} className="ms-2">
                        Kirim Ulang via WA
                    </Button>
                </div>
            </div>
        </div>
    );
}
