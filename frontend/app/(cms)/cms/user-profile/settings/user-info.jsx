import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@iconify/react";

const UserInfo = ({ user }) => {
    const userInfo = [
        {
            icon: "majesticons:code-block-line",
            label: "Nama Lengkap",
            value: user?.name
        },
        {
            icon: "nonicons:class-16",
            label: "Username",
            value: user?.username
        },
        {
            icon: "ic:outline-email",
            label: "E-Mail",
            value: user?.email
        },
        {
            icon: "tabler:phone",
            label: "No. Telepon",
            value: user?.phone
        },
    ]

    return (
        <>
            <Card>
                <CardHeader className="border-none mb-0">
                    <CardTitle className="text-lg font-medium text-default-800">Informasi User</CardTitle>
                </CardHeader>
                <CardContent className="px-4">
                    <ul className="mt-2 space-y-4">
                        {
                            userInfo.map((item, index) => (
                                <li
                                    key={`user-info-${index}`}
                                    className="flex"
                                >
                                    <div className="flex-none 2xl:w-32 flex gap-1.5">
                                        <span className="pt-0.5">{<Icon icon={item.icon} className="w-4 h-4 text-primary" />}</span>
                                        <span className="text-sm font-medium text-default-800">{item?.label}</span>
                                    </div>
                                    <div className="px-1">:</div>
                                    <div className="flex-1 text-sm text-default-700">{item.value}</div>
                                </li>
                            ))
                        }
                    </ul>
                </CardContent>
            </Card>
        </>
    );
};

export default UserInfo;