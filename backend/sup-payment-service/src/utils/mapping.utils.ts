const commonStatuses = {
    0: 'NOT ACTIVE',
    1: 'ACTIVE',
}

function invoiceStatuses(value: number): string {
    return _useCommonStatus(value)
}

function roleStatuses(value: number): string {
    return _useCommonStatus(value)
}

function _useCommonStatus(value: number): string {
    const statusMap: { [key: number]: string } = commonStatuses

    return statusMap[value];
}

export {
    invoiceStatuses,
    roleStatuses,
}