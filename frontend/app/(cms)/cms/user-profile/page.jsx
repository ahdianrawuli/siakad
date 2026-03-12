"use client"
import { Fragment, useState } from "react"

import Settings from "./settings/page"
import { userAuthStore } from "@/store/auth.store";

const Page = () => {
    const { user } = userAuthStore();

    if (!user) return null;

    return (
        <Fragment>
            <div className="mt-6">
                <Settings user={user} />
            </div>
        </Fragment>
    )

};

export default Page;