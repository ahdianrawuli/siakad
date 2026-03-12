const registrationStatus = {
    REGISTER: 'default',
    WAITING_PAYMENT: 'warning',
    WAITING_PAYMENT_VALIDATION: 'info',
    STUDENT_VALIDATION: 'success',
    SUCCESS: 'primary',
    CANCELLED: 'destructive'
}

const studentStatus = {
    REGISTERED: 'success',
    ACTIVE: 'primary',
    GRADUATED: 'info',
    TRANSFERRED: 'warning',
    DROPPED: 'destructive',
}

const invoiceStatus = {
    WAITING_PAYMENT: 'primary',
    WAITING_VALIDATION: 'info',
    VALIDATION_FAILED: 'warning',
    PAID: 'success',
    CANCELLED: 'destructive',
    EXPIRED: 'dark'
}

const paymentStatus = {
    WAITING_PAYMENT: 'info',
    WAITING_VALIDATION: 'warning',
    VALIDATION_FAILED: 'destructive',
    PAID: 'primary',
    CANCELLED: 'dark'
}

const booleanStatus = {
    true: 'primary',
    false: 'destructive',
}

const stringStatus = {
    ACTIVE: 'primary',
    NOT_ACTIVE: 'destructive',
    INACTIVE: 'destructive'
}

const user = {
    entity: {
        STAFF: 'success',
        GURU: 'primary'
    }
}

const violationCategory = {
    RINGAN: "success",
    SEDANG: "warning",
    BERAT: "destructive"
}

const violationStatus = {
    INDICATED: "warning",
    INVESTIGATING: "info",
    DISMISSED: "dark",
    PROVENGUILTY: "destructive",
}

const ppdbStatus = {
    DRAFT: "success",
    ACTIVE: "primary",
    ENDED: "warning",
    CLOSED: "info",
    CANCELLED: "destructive",
}

const staffStatus = {
    ACTIVE: "success",
    RETIRED: "info",
    RESIGN: "dark",
    INACTIVE: "destructive"
}

const PARStatuses = {
    PENDING: 'warning',
    APPROVED: 'success',
    REJECTED: 'destructive'
}

const conselingStatus = {
    REQUESTED: 'warning',
    REJECTED: 'destructive',
    SCHEDULED: 'primary',
    CLOSED: 'success'
}

const badges = {
    registrations: {
        status: registrationStatus,
    },
    status: {
        student: studentStatus,
        invoice: invoiceStatus,
        payment: paymentStatus,
    },
    stringStatus,
    user,
    booleanStatus,
    violationCategory,
    violationStatus,
    ppdbStatus,
    staffStatus,
    PARStatuses,
    conseling: {
        status: conselingStatus,
    },
}

export default badges;