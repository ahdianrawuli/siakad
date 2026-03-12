"use client";
import TanstackProvider from "@/provider/providers.client";
import Providers from "@/provider/providers";
import DirectionProvider from "@/provider/direction.provider";

import LayoutLoader from "@/components/layout-loader";
import { useLoadingStore } from "@/store";
import { userAuthSync } from "@/hooks/use-auth-sync";
import { userAuthInit } from "@/hooks/use-auth-init"

export default function PublicLayoutProvider({ children }) {
    const { isLoading } = useLoadingStore();
    userAuthSync();
    userAuthInit();

    return (
        <TanstackProvider>
            <Providers>
                <DirectionProvider>
                    {isLoading && <LayoutLoader />}
                    {children}
                </DirectionProvider>
            </Providers>
        </TanstackProvider>
    );
}