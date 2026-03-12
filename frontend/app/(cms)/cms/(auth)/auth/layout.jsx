import "@/app/assets/scss/globals.scss"
import "@/app/assets/scss/theme.scss";
import "simplebar-react/dist/simplebar.min.css";
import { siteConfig } from "@/config/site";
import Providers from "@/provider/providers";
import DirectionProvider from "@/provider/direction.provider";
import TanstackProvider from "@/provider/providers.client";

export const metadata = {
    title: {
        default: `Login | ${siteConfig.name}`,
        template: `%s - ${siteConfig.name}`,
    },
    description: siteConfig.description,
};

const CmsAuthLayout = ({ children }) => {
    return (
        <TanstackProvider>
            <Providers>
                <DirectionProvider>
                    {children}
                </DirectionProvider>
            </Providers>
        </TanstackProvider>
    );
};

export default CmsAuthLayout;
