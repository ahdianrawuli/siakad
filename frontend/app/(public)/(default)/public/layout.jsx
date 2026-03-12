// "use client"
import "@/app/assets/scss/globals.scss"
import "@/app/assets/scss/theme.scss";
import { Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Toaster } from "react-hot-toast";

import "simplebar-react/dist/simplebar.min.css";
import "flatpickr/dist/themes/light.css";

import PublicLayoutProvider from "@/provider/public.layout.provider";
import PublicHeader from "@/components/partials/public/header"
import PublicFooter from "@/components/partials/public/footer"

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: {
        default: `${siteConfig.name}`,
        template: `%s - ${siteConfig.name}`,
    },
    description: siteConfig.description,
};

const PublicLayout = ({ children }) => {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Toaster containerStyle={{ zIndex: 88883 }} />

                <PublicHeader />
                <PublicLayoutProvider>{children}</PublicLayoutProvider>
                <PublicFooter />
            </body>
        </html>
    );
};

export default PublicLayout;