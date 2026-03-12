"use client";
import { cn } from "@/lib/utils";
import { useThemeStore } from "@/store";
import { ThemeProvider } from "next-themes";
import { ReactToaster } from "@/components/ui/toaster";
import { Toaster } from "react-hot-toast";
import { SonnToaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";

const Providers = ({ children }) => {
    const { theme, radius } = useThemeStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="dash-tail-app h-full">{children}</div>;
    }

    return (
        <ThemeProvider attribute="class" enableSystem={false} defaultTheme="light">
            <div
                className={cn("dash-tail-app", "theme-" + theme, "h-full")}
                style={{ "--radius": `${radius}rem` }}
            >
                {children}
                <ReactToaster />
            </div>
            <Toaster containerStyle={{ zIndex: 99991 }} />
            <SonnToaster />
        </ThemeProvider>
    );
};

export default Providers;