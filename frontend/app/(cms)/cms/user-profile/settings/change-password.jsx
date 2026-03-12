"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ConfirmationDialog from "@/components/confirmation-dialog";
import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";
import { Eye, EyeOff } from "lucide-react";
import { showToast } from "@/components/customize/toast";
import { useLoadingStore } from "@/store/";
import Users from "@/app/api/users";

const ChangePassword = ({ userId }) => {
    const [currentPasswordType, setCurrentPasswordType] = useState("password")
    const [newPasswordType, setNewPasswordType] = useState("password")
    const [confirmPasswordType, setConfirmPasswordType] = useState("password")
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const { setLoading } = useLoadingStore();
    const [todoAction, setTodoAction] = useState("");
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [titleText, setTitleText] = useState("");
    const [confirmDescription, setConfirmDescription] = useState("");
    const [buttonText, setButtonText] = useState("");
    const [buttonText2, setButtonText2] = useState("");

    const confirmDialog = (todo) => {
        setTodoAction(todo);
        if (todo === "update") {
            setTitleText("Apakah yakin ingin merubah password?");
            setConfirmDescription(
                `Tindakan ini tidak dapat dikembalikan. Tindakan ini akan merubah password Anda secara permanen.`
            );
            setButtonText("Ubah");
            setButtonText2("Mengubah");
            setOpenConfirmDialog(true);
        }
    }

    const onCloseConfirmDialog = () => {
        setOpenConfirmDialog(false);
    };

    const onConfirmDialog = async () => {
        setLoading(true);
        try {
            let response = {};

            if (todoAction === "update") {
                response = await Users.updatePassword(userId, {
                    old_password: currentPassword,
                    new_password: newPassword,
                    new_password_confirm: confirmPassword,
                });
            }

            if (response.success) {
                showToast("success", "Berhasil mengubah password");
                setLoading(false);
                setOpenConfirmDialog(false);
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
            } else {
                showToast("error", "Password lama tidak sesuai");
                setTimeout(() => {
                    setLoading(false)
                }, 1500)
                return;
            }

        } catch (error) {
            console.error("Failed to update password", error);
        }
    };

    const handleOpenDialog = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            showToast("error", "Semua field wajib diisi");
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast("error", "Konfirmasi password tidak sama");
            return;
        }

        if (newPassword.length < 8) {
            showToast("error", "Password minimal 8 karakter");
            return;
        }

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).+$/;
        if (!passwordRegex.test(newPassword)) {
            showToast("error", "Password harus mengandung huruf dan angka");
            return;
        }

        confirmDialog("update");
    };

    return (
        <>
            <Card className="rounded-t-none pt-6">
                <CardContent>
                    <div className="grid grid-cols-12 md:gap-x-12 gap-y-5">
                        <div className="col-span-12 md:col-span-6">
                            <Label htmlFor="currentPassword" className="mb-2 text-default-800">Password Lama</Label>
                            <div className="relative">
                                <Input
                                    id="currentPassword"
                                    type={currentPasswordType}
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                />
                                <Eye
                                    className={cn("absolute right-3 top-1/2 -translate-y-1/2 text-default-500 w-4 h-4 cursor-pointer", currentPasswordType === "text" && "hidden")}
                                    onClick={() => setCurrentPasswordType("text")}
                                />
                                <EyeOff
                                    className={cn("absolute right-3 top-1/2 -translate-y-1/2 text-default-500 w-4 h-4 cursor-pointer", currentPasswordType === "password" && "hidden")}
                                    onClick={() => setCurrentPasswordType("password")}
                                />
                            </div>
                        </div>
                        <div className="col-span-12 md:col-span-6"></div>
                        <div className="col-span-12 md:col-span-6">
                            <Label htmlFor="newPassword" className="mb-2 text-default-800">Password Baru</Label>
                            <div className="relative">
                                <Input
                                    id="newPassword"
                                    type={newPasswordType}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                                <Eye
                                    className={cn("absolute right-3 top-1/2 -translate-y-1/2 text-default-500 w-4 h-4 cursor-pointer", newPasswordType === "text" && "hidden")}
                                    onClick={() => setNewPasswordType("text")}
                                />
                                <EyeOff
                                    className={cn("absolute right-3 top-1/2 -translate-y-1/2 text-default-500 w-4 h-4 cursor-pointer", newPasswordType === "password" && "hidden")}
                                    onClick={() => setNewPasswordType("password")}
                                />
                            </div>
                        </div>
                        <div className="col-span-12 md:col-span-6">
                            <Label htmlFor="confirmPassword" className="mb-2 text-default-800">Konfirmasi Password</Label>
                            <div className="relative">
                                <Input
                                    id="confirmPassword"
                                    type={confirmPasswordType}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                <Eye
                                    className={cn("absolute right-3 top-1/2 -translate-y-1/2 text-default-500 w-4 h-4 cursor-pointer", confirmPasswordType === "text" && "hidden")}
                                    onClick={() => setConfirmPasswordType("text")}
                                />
                                <EyeOff
                                    className={cn("absolute right-3 top-1/2 -translate-y-1/2 text-default-500 w-4 h-4 cursor-pointer", confirmPasswordType === "password" && "hidden")}
                                    onClick={() => setConfirmPasswordType("password")}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 text-sm font-medium text-default-800">Ketentuan Password:</div>
                    <div className="mt-3 space-y-1.5">
                        {
                            [
                                "Minimal 8 karakter.",
                                "Kombinasi huruf dan angka."
                            ].map((item, index) => (
                                <div
                                    className="flex items-center gap-1.5"
                                    key={`requirement-${index}`}
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-default-400"></div>
                                    <div className="text-xs text-default-600">{item}</div>
                                </div>
                            ))
                        }
                    </div>
                    <div className="mt-6 flex gap-5 justify-end">
                        <Button onClick={() => handleOpenDialog()}>
                            <Icon icon="heroicons:lock-closed" className="w-5 h-5 text-primary-foreground me-1" />
                            Ubah Password
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <ConfirmationDialog
                open={openConfirmDialog}
                onConfirm={onConfirmDialog}
                onClose={onCloseConfirmDialog}
                titleText={titleText}
                description={confirmDescription}
                buttonText={buttonText}
                buttonText2={buttonText2}
                defaultToast={false}
            />
        </>
    );
};

export default ChangePassword;