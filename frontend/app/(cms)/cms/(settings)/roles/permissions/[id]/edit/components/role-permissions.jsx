"use client"
import { useEffect, useState, useRef } from "react";

import { Icon } from "@iconify/react";

import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { showToast } from "@/components/customize/toast";

import Users from "@api/users"
import { useLoadingStore } from "@/store";

const permissions = ["CREATE", "READ", "UPDATE", "DELETE"];
const RolePermissions = ({ roleId }) => {
    const [menus, setMenus] = useState([])
    const [selected, setSelected] = useState({});
    const [role, setRole] = useState({});
    const inputRefs = useRef({});
    const { setLoading } = useLoadingStore();

    const roleDetail = async() => {
        try {
            const role = await Users.role.detail(roleId)

            if (role?.success) {
                setRole(role?.data)
            }
        } catch (error) {
            console.error('Error Get Role Detail : ', error)
        }
    }

    const fetchMenuAll = async () => {
        try {
            const rolePermissions = await Users.menu.listsAll({
                role_id: roleId
            });

            if (rolePermissions?.success) {
                const menusData = rolePermissions?.data;

                // build initial selected
                const initialSelected = {};
                menusData.forEach((menu) => {
                    menu.child.forEach((child) => {
                        if (child.permission && child.permission.length > 0) {
                            initialSelected[child.id] = child.permission[0].action;
                        }
                    });
                });

                setMenus(menusData)
                setSelected(initialSelected)
            }
        } catch (error) {
            console.error('Error Effect Role Permission : ', error)
        }
    }

    useEffect(() => {
        fetchMenuAll();
        roleDetail();
    }, [])

    const handleCheckboxChange = (menuId, permission, checked) => {
        setSelected((prev) => {
            const current = prev[menuId] || [];
            if (checked) {
                return { ...prev, [menuId]: [...current, permission] };
            } else {
                return { ...prev, [menuId]: current.filter((p) => p !== permission) };
            }
        });
    };

    const handleCheckboxChangeAll = (menu, checked) => {
        setSelected((prev) => {
            const updated = { ...prev };
            menu.child.forEach((child) => {
                if (checked) {
                    updated[child.id] = [...permissions];
                } else {
                    updated[child.id] = [];
                }
            });
            return updated;
        });
    };

    const handleSubmit = async () => {
        setLoading(true)
        const payload = {
            permission: Object.entries(selected).map(([menuId, actions]) => ({
                menu_id: Number(menuId),
                action: actions,
            })),
        };

        try {
            const response = await Users.role.permissions.update(roleId, payload)

            if (response.success) {
                showToast("success", "Berhasil memperbaharui role permission.", 1500);
                setTimeout(() => {
                    setLoading(false)
                    fetchMenuAll()
                }, 2000);
            } else {

            }
        } catch (error) {
            console.error('Error Update Role Permissions : ', error)
        }
    };

    const hasAllPermissions = (child) => {
        const required = ["CREATE", "READ", "UPDATE", "DELETE"];
        const actions = selected[child.id] || [];
        return required.every((perm) => actions.includes(perm));
    };

    return (
        <>
            <CardHeader className="flex-row items-center border-none mb-0">
                <CardTitle className="flex-1">Edit Role Permission : <span className="font-semibold">{role.name}</span></CardTitle>
                <Button className="mt-4" onClick={handleSubmit}>
                    Submit
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="">
                        {menus.map((menu, idx) => {
                            const allChildrenHaveFullPermission = menu.child.every(hasAllPermissions);

                            return (
                                <div key={idx} className="menu-group">
                                    <div className="flex items-center justify-between font-semibold text-base bg-gray-200 dark:bg-gray-500 p-2">
                                        <label className="flex-1 inline-flex menu-title">{menu.parent_name}</label>
                                        <div className="flex">
                                            <Checkbox
                                                id={`menu-parent-permission-${menu.id}`}
                                                className="flex-1"
                                                checked={allChildrenHaveFullPermission}
                                                onCheckedChange={(checked) => handleCheckboxChangeAll(menu, checked)}
                                            // ref={(el) =>
                                            //     (inputRefs.current[`${child.alias}-${idx}`] = el)
                                            // }
                                            />
                                            <span className="ms-2 text-sm">Check All</span>
                                        </div>
                                    </div>

                                    <ul className="menu-list">
                                        {menu.child.map((child) => (
                                            <li key={child.id} className="menu-item py-1 border-b border-gray-300 last:border-b-0 hover:bg-cyan-100 dark:hover:bg-cyan-500">
                                                <div className="grid grid-cols-12 gap-2 py-2 px-4">
                                                    <div className="col-span-4 inline-flex">
                                                        <Icon icon={child.icon} className="w-5 h-5 mr-2" />
                                                        <span>{child.name}</span>
                                                    </div>
                                                    <div className="col-span-8 grid grid-cols-12">
                                                        {permissions.map((permission) => {
                                                            const isChecked = selected[child.id]?.includes(permission) || false;

                                                            return (
                                                                <div key={`div-menu-${child.alias}-${child.id}-${permission}`} className="col-span-3 flex flex-row">
                                                                    <Checkbox
                                                                        id={`menu-role-permission-${child.id}-${permission}`}
                                                                        checked={isChecked}
                                                                        onCheckedChange={(checked) =>
                                                                            handleCheckboxChange(child.id, permission, checked)
                                                                        }
                                                                        ref={(el) =>
                                                                            (inputRefs.current[`${child.alias}-${idx}`] = el)
                                                                        }
                                                                    />
                                                                    <label
                                                                        htmlFor={`menu-role-permission-${child.id}-${permission}`}
                                                                        className="text-gray-700 cursor-pointer ms-2"
                                                                    >
                                                                        {permission}
                                                                    </label>
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </CardContent>
        </>
    )
}

export default RolePermissions;