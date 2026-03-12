import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useRouter, usePathname } from "next/navigation";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const isLocationMatch = (targetLocation, locationName) => {
    return (
        locationName === targetLocation ||
        locationName.startsWith(`${targetLocation}/`)
    );
};

export const RGBToHex = (r, g, b) => {
    const componentToHex = (c) => {
        const hex = c.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    };

    const redHex = componentToHex(r);
    const greenHex = componentToHex(g);
    const blueHex = componentToHex(b);

    return "#" + redHex + greenHex + blueHex;
};

export function hslToHex(hsl) {
    // Remove "hsla(" and ")" from the HSL string
    hsl = hsl.replace("hsla(", "").replace(")", "");

    // Split the HSL string into an array of H, S, and L values
    const [h, s, l] = hsl.split(" ").map((value) => {
        if (value.endsWith("%")) {
            // Remove the "%" sign and parse as a float
            return parseFloat(value.slice(0, -1));
        } else {
            // Parse as an integer
            return parseInt(value);
        }
    });

    // Function to convert HSL to RGB
    function hslToRgb(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;

        let r, g, b;

        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };

            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }

        // Convert RGB values to integers
        const rInt = Math.round(r * 255);
        const gInt = Math.round(g * 255);
        const bInt = Math.round(b * 255);

        // Convert RGB values to a hex color code
        const rgbToHex = (value) => {
            const hex = value.toString(16);
            return hex.length === 1 ? "0" + hex : hex;
        };

        return `#${rgbToHex(rInt)}${rgbToHex(gInt)}${rgbToHex(bInt)}`;
    }

    // Call the hslToRgb function and return the hex color code
    return hslToRgb(h, s, l);
}

export const hexToRGB = (hex, alpha) => {
    var r = parseInt(hex.slice(1, 3), 16),
        g = parseInt(hex.slice(3, 5), 16),
        b = parseInt(hex.slice(5, 7), 16);

    if (alpha) {
        return "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";
    } else {
        return "rgb(" + r + ", " + g + ", " + b + ")";
    }
};

export const formatTime = (time) => {
    if (!time) return "";

    const date = new Date(time);
    return date.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false, // 24 jam
    });
};

// object check
export function isObjectNotEmpty(obj) {
    if (typeof obj !== "object" || obj === null) {
        return false;
    }
    return Object.keys(obj).length > 0;
}

export function isAllEmpty(obj) {
    return Object.values(obj).every(value =>
        value === "" || value === 0 || value === false || value === "0"
    );
}

export const formatDate = (date, weekday = false) => {
    const options = { year: "numeric", month: "long", day: "numeric" };

    if (weekday)
        options.weekday = "long"

    return new Date(date).toLocaleDateString("id-ID", options);
};

// random word
export function getWords(inputString) {
    // Remove spaces from the input string
    const stringWithoutSpaces = inputString.replace(/\s/g, "");

    // Extract the first three characters
    return stringWithoutSpaces.substring(0, 3);
}

// for path name
export function getDynamicPath(pathname) {
    const prefixes = ["en", "bn", "ar"];

    for (const prefix of prefixes) {
        if (pathname.startsWith(`/${prefix}/`)) {
            return `/${pathname.slice(prefix.length + 2)}`;
        }
    }

    return pathname;
}

// translate

export const translate = (title, trans) => {
    const lowercaseTitle = title.toLowerCase();

    if (trans?.hasOwnProperty(lowercaseTitle)) {
        return trans[lowercaseTitle];
    }

    return title;
};


export const formatPhoneNumber = (phoneNumber) => {
    // Hilangkan spasi dan karakter non-digit kecuali +
    let cleaned = phoneNumber.replace(/[^\d+]/g, '');

    if (cleaned.startsWith('0')) {
        // 08xxxx → +628xxxx
        cleaned = '+62' + cleaned.slice(1);
    } else if (cleaned.startsWith('62') && !cleaned.startsWith('+62')) {
        // 628xxxx → +628xxxx
        cleaned = '+' + cleaned;
    } else if (!cleaned.startsWith('+62')) {
        // fallback: kalau gak ada prefix yg bener, tambahin +62
        cleaned = '+62' + cleaned;
    }

    return cleaned;
};

export const formatPhoneToLocal = (phone) => {
  if (!phone) return "";
  return phone.replace(/^\+62/, "0");
};

export function ucwords(str = "") {
    return str
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatCurrency(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

export function getTableFilterOptions(data) {
    return Object.entries(data).map(([key, val]) => (
        {
            label: val,
            value: key
        }
    ))
}

export function getTableFilterOptionsFromData(data, key) {
    const unique = Array.from(new Set(data.map(item => item[key])));
    return unique.map(value => ({
        value,
        label: value.replace(/_/g, " ")
    }));
}

export function truncateHtml(html, maxLength = 300) {
    const div = document.createElement("div");
    div.innerHTML = html;
    const text = div.textContent || div.innerText || "";

    if (text.length <= maxLength) {
        return html;
    }

    const truncated = text.substring(0, maxLength) + "...";

    return `<p>${truncated}</p>`;
};

export function timeAgo(dateString) {
    const now = new Date();
    const past = new Date(dateString);
    const diffMs = now - past; // selisih dalam ms

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30); // kira2 aja

    if (months > 0) {
        return `${months} bulan ${days % 30} hari lalu`;
    }
    if (days > 0) {
        return `${days} hari lalu`;
    }
    if (hours > 0) {
        const min = minutes % 60;
        return min > 0 ? `${hours} jam ${min} menit lalu` : `${hours} jam lalu`;
    }
    if (minutes > 0) {
        return `${minutes} menit lalu`;
    }
    return `${seconds} detik lalu`;
}

export function getInitials(fullName = "") {
    if (!fullName) return "";

    const words = fullName.trim().split(/\s+/);
    if (words.length === 1) {
        return words[0].substring(0, 2).toUpperCase();
    }

    const first = words[0][0];
    const second = words[1][0];

    return (first + second).toUpperCase();
}