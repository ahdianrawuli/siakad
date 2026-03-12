import toast from "react-hot-toast";
import { Icon } from "@iconify/react";

export const showToast = (type, message, duration = 4000) => {

    const renderMessageContent = (msg) => {
        // Jika object dengan title + messages
        if (typeof msg === "object" && !Array.isArray(msg)) {
            return (
                <div className="text-sm">
                    <p className="font-semibold mb-1">
                        {msg.title || "Validasi Gagal, Mohon periksa kembali data anda. Field:"}
                    </p>

                    {Array.isArray(msg.messages) && (
                        <ul className="list-disc ml-5 space-y-1">
                            {msg.messages.map((m, i) => (
                                <li key={i}>{m}</li>
                            ))}
                        </ul>
                    )}
                </div>
            );
        }

        // Jika msg array → gunakan header default
        if (Array.isArray(msg)) {
            return (
                <div className="text-sm">
                    <p className="font-semibold mb-1">
                        Validasi Gagal, Mohon periksa kembali data anda. Field :
                    </p>
                    <ul className="list-disc ml-5 space-y-1">
                        {msg.map((m, i) => (
                            <li key={i}>{m}</li>
                        ))}
                    </ul>
                </div>
            );
        }

        // Jika string biasa
        return msg;
    };

    const baseOptions = {
        position: "top-right",
        duration,
        style: {
            padding: "12px 16px",
            borderRadius: "6px",
            fontSize: "14px",
            zIndex: 99999,
            position: "relative",
        },
        className: `overflow-hidden z-[88888] ${type === "success"
                ? "bg-green-300"
                : type === "error"
                    ? "bg-red-300"
                    : type === "info"
                        ? "bg-teal-300"
                        : "bg-teal-300"
            } before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-[8px]`,
    };

    const content = renderMessageContent(message);

    switch (type) {
        case "success":
            baseOptions.className += " before:bg-green-600";
            toast.success(content, baseOptions);
            break;

        case "error":
            baseOptions.className += " before:bg-red-600";
            toast.error(content, baseOptions);
            break;

        case "loading":
            baseOptions.className += " before:bg-teal-600";
            toast.loading(content, baseOptions);
            break;

        case "info":
            baseOptions.className += " before:bg-teal-600";
            baseOptions.icon = <Icon icon="streamline:ringing-bell-notification" />;
            toast(content, baseOptions);
            break;

        default:
            toast(content, baseOptions);
    }
};