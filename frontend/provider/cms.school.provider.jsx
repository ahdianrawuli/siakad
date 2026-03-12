"use client"

import React, { createContext, useContext, useState, useEffect } from "react";
import Schools from "../app/api/schools";
import { userAuthStore } from "@/store/auth.store";

const CmsUserSchoolContext = createContext(undefined);

export function CmsUserSchoolProvider({ children }) {
    const [school, setSchool] = useState(null);
    const user = userAuthStore((state) => state.user);

    if (!user) return null;

    useEffect(() => {
        const fetchSchool = async () => {
            if (user && user?.school_id) {
                try {
                    const response = await Schools.detail(user.school_id);
                    setSchool(response?.data);
                } catch (error) {
                    console.error("Failed to fetch school data:", error);
                }
            } else {
                setSchool(null);
            }
        };

        fetchSchool();
    }, [user]);

    return (
        <CmsUserSchoolContext.Provider value={{ school, setSchool }}>
            {children}
        </CmsUserSchoolContext.Provider>
    );
}

export function useCmsUserSchool() {
    const context = useContext(CmsUserSchoolContext);
    if (context === undefined) {
        throw new Error("useCmsUserSchool must be used within a CmsUserSchoolProvider");
    }
    return context;
}   