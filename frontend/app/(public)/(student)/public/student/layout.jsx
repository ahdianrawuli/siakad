// "use client";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import PublicLayoutProvider from "@/provider/public.layout.provider";

import StudentDashBoardLayoutProvider from "@/provider/student.dashboard.layout.provider"
import { StudentRegistrationProvider } from "@/provider/student.registrations.provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Student Area",
    description: "Halaman khusus student",
};

export default function StudentLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Toaster containerStyle={{ zIndex: 88883 }} />

                <PublicLayoutProvider>
                    <StudentDashBoardLayoutProvider>
                        <StudentRegistrationProvider>
                            {children}
                        </StudentRegistrationProvider>
                    </StudentDashBoardLayoutProvider>
                </PublicLayoutProvider>
            </body>
        </html>
    );
}