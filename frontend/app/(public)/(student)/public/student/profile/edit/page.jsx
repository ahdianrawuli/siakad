"use client";


import { useStudentRegistration } from "@/provider/student.registrations.provider";


const EditProfilePage = () => {
    const { registration } = useStudentRegistration();

    return (
        <div className="flex flex-col gap-6">
            Halaman edit
        </div>
    )
}

export default EditProfilePage;