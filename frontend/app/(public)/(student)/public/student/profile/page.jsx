"use client";

import StudentProfilPage from "../components/profile"

import { useStudentRegistration } from "@/provider/student.registrations.provider";


const ProfilePage = () => {
    const { registration } = useStudentRegistration();

    return (
        <div className="flex flex-col gap-6">
            <StudentProfilPage registration={registration} />
        </div>
    )
}

export default ProfilePage;