import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@iconify/react";

const UserInfo = ({ school }) => {
    const userInfo = [
        {
            icon: "majesticons:code-block-line",
            label: "NPSN",
            value: school?.npsn
        },
        {
            icon: "nonicons:class-16",
            label: "Level",
            value: school?.level
        },
        {
            icon: "mingcute:location-2-line",
            label: "Alamat",
            value: `${school?.address} - ${school?.village} - ${school?.district} - ${school?.city} - ${school?.province} - ${school?.postal_code}`
        },
        {
            icon: "ic:outline-email",
            label: "E-Mail",
            value: school?.email
        },
        {
            icon: "tabler:phone",
            label: "No. Telepon",
            value: school?.phone_primary
        },
        {
            icon: "",
            label: "",
            value: school?.phone_secondary
        },
    ]

    return (
        <>
            <Card>
                <CardHeader className="border-none mb-0">
                    <CardTitle className="text-lg font-medium text-default-800">Information</CardTitle>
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
            <Card>
                <CardHeader className="flex-row justify-between items-center mb-3 border-none">
                    <CardTitle className="text-lg font-medium text-default-800">About</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-default-600 mb-3">Hi I'm Jennyfer Frankin, It will be as simple as Occidental; in fact, it will be Occidental.
                        To an English person, it will seem like simplified English,
                        as a skeptical Cambridge friend of mine told me what Occidental is European languages are members of the same family.</div>
                    <div className="text-sm text-default-600">
                        You always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less.
                        Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites.
                        This may be the most commonly encountered tip I received from the designers I spoke with.
                        They highly encourage that you use different fonts in one design, but do not over-exaggerate and go overboard.
                    </div>
                </CardContent>
            </Card>
        </>
    );
};

export default UserInfo;