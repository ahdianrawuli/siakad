"use client"
import { Fragment, useState } from "react"

import InfoPage from "./components/pages/info"

import { useCmsUserSchool } from "@/provider/cms.school.provider";

const Page = () => {
    const [, setModalOpen] = useState(false);
    const [, setIsEdit] = useState(false);
    const [, setSelectedRow] = useState(null);

    const { school } = useCmsUserSchool();

    if (!school) return null;

    return (
        <Fragment>
            <div className="grid grid-cols-2 gap-6">
                <InfoPage school={school} />
            </div>
        </Fragment>
    )

};

export default Page;