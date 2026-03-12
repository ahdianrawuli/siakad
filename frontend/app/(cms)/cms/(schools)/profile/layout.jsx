"use client"
import React from "react"

import Header from "./components/header"

import { useCmsUserSchool } from "@/provider/cms.school.provider";

const Layout = ({ children }) => {
    const { school } = useCmsUserSchool();

    if (!school) return null;

    return (
        <React.Fragment>
            <Header school={school} />
            <div className="pt-6">
                {children}
            </div>
        </React.Fragment>
    )
};

export default Layout;
