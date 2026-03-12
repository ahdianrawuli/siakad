"use client"
import React from "react"

import Navbar from "./components/navbar"

import { useCmsUserSchool } from "@/provider/cms.school.provider";

const Layout = ({ children }) => {
    const { school } = useCmsUserSchool();

    if (!school) return null;

    return (
        <React.Fragment>
            <Navbar school={school} />
            <div >
                {children}
            </div>
        </React.Fragment>
    )
};

export default Layout;
