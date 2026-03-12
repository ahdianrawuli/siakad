import React from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";

const AlertModal = ({ show, onClose, message, type }) => {
    if (!show) return null;

    const iconMap = {
        warning: {
            icon: "mdi:alert-circle-outline",
            color: "text-yellow-500",
            bg: "bg-yellow-100",
        },
        error: {
            icon: "mdi:close-circle-outline",
            color: "text-red-500",
            bg: "bg-red-100",
        }
    };

    const { icon, color, bg } = iconMap[type]


    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 px-4 sm:px-0">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md sm:max-w-lg p-5 sm:p-6 relative transition-all duration-300">
                <div className="flex flex-col items-center text-center gap-4 sm:gap-6">
                    <div
                        className={`flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full ${bg}`}
                    >
                        <Icon icon={icon} className={`w-8 h-8 sm:w-10 sm:h-10 ${color}`} />
                    </div>
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed px-2">{message}</p>
                    <Button
                        color="success"
                        onClick={onClose}
                        className="w-full sm:w-auto px-5 sm:px-8 py-2 sm:py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all"
                    >
                        OK
                    </Button>
                </div>
            </div>
        </div >
    );
};

export default AlertModal;