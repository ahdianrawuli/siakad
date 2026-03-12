import apiClient from "./api-client.utils"

const commonStatuses = {
    0: 'NOT ACTIVE',
    1: 'ACTIVE',
}

function userStatuses(value: number): string {
    return _useCommonStatus(value)
}

function roleStatuses(value: number): string {
    return _useCommonStatus(value)
}

function _useCommonStatus(value: number): string {
    const statusMap: { [key: number]: string } = commonStatuses

    return statusMap[value];
}

async function mappingUsers(school_id: string) {
    const UsersMap: Record<number, { id: number, name: string }> = {};

    const users = await apiClient({
        method: 'GET', url: process.env.USER_SERVICE_HOST + `/user/internal`,
        params: {
            entity: 'STAFF'
        },
        payload: {
            school_id: school_id
        }
    });

    if (!users?.data) {
        return null;
    }

    (users?.data || []).map((user: any) => {
        UsersMap[user?.entity_id] = {
            id: user?.role?.id,
            name: user?.role?.name,
        };
    })

    return UsersMap
}

export {
    userStatuses,
    roleStatuses,
    mappingUsers
}