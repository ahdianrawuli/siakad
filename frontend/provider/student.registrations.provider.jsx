"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import Students from "@api/students";
import { userPublicAuthStore } from "@/store/public.auth.store";

const StudentRegistrationContext = createContext(undefined);

export function StudentRegistrationProvider({ children }) {
    const [registration, setRegistration] = useState(null);
    const userPublic = userPublicAuthStore((state) => state.userPublic);

    useEffect(() => {
        if (!userPublic) return null;

        async function fetchRegistration() {
            try {
                const response = await Students.registration.detail.parent({
                    guardian_id: userPublic.entity_id
                })

                setRegistration(response?.data);
            } catch (err) {
                console.error("Failed to fetch registration:", err);
            } finally {
                // setLoading(false);
            }
        }

        fetchRegistration();
    }, []);

    return (
        <StudentRegistrationContext.Provider value={{ registration, setRegistration }}>
            {children}
        </StudentRegistrationContext.Provider>
    );
}

export function useStudentRegistration() {
    const context = useContext(StudentRegistrationContext);
    if (!context) {
        throw new Error("useStudentRegistration must be used within StudentRegistrationProvider");
    }
    return context;
}