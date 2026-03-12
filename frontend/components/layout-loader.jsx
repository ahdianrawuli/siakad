"use client"
import { createPortal } from "react-dom";
import { ThreeCircles } from 'react-loader-spinner';
import { useEffect, useState } from "react";

const LoadingFragment = ({ withLoader = true }) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
        // disable scroll halaman belakang saat loader muncul
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    if (!mounted) return null;
    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm pointer-events-auto">
            {/* overlay menyerap semua klik */}
            {withLoader && (
                <div className="z-10 pointer-events-none">
                    <ThreeCircles
                        visible={true}
                        height="100"
                        width="200"
                        color="#4fa94d"
                        innerCircleColor="#ff6000"
                        middleCircleColor="#159bd7"
                        outerCircleColor="#253b80"
                        ariaLabel="three-circles-loading"
                    />
                </div>
            )}
        </div>,
        document.body
    );
};

export default LoadingFragment;