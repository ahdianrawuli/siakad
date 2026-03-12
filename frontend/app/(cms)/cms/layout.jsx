import "../../assets/scss/globals.scss";
import "../../assets/scss/theme.scss";
import "simplebar-react/dist/simplebar.min.css";
import "flatpickr/dist/themes/light.css";

import { siteConfig } from "@/config/site";
import CmsLayoutClient from "@/provider/cms.layout.provider";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: {
        default: siteConfig.name,
        template: `%s - ${siteConfig.name}`,
    },
    description: siteConfig.description,
};

export default function CmsPageLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <CmsLayoutClient>
                    {children}
                </CmsLayoutClient>
            </body>
        </html>
    );
}