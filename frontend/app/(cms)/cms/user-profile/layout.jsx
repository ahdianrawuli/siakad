"use client"

import React from "react"
import Header from "./components/header";
import { userAuthStore } from "@/store/auth.store";

const Layout = ({ children }) => {
    const { user } = userAuthStore();

    return (
        <React.Fragment>
            <Header user={user} />
            {children}
        </React.Fragment>
    );
};

export default Layout;
