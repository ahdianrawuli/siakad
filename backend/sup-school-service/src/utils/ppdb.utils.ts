import moment from 'moment'
import HttpError from './error-handler.utils'

export function getActivePpdbPeriod(
    periods?: {
        start_period: string
        end_period: string
    }[] | null
) {
    if (!periods || periods.length === 0) return null

    const today = moment()

    return (
        periods.find(period => {
            const start = moment(period.start_period, 'YYYY-MM-DD')
            const end = moment(period.end_period, 'YYYY-MM-DD')

            return today.isBetween(start, end, undefined, '[]')
        }) || null
    )
}

/**
 * Validasi:
 * - start_period <= end_period
 * - tidak ada tabrakan antar period
 * - format tanggal diasumsikan YYYY-MM-DD
 */
export function validatePeriodsOverlap(periods: any[]) {
    if (!periods || periods.length === 0) return true

    // sort berdasarkan start_period
    const sortedPeriods = [...periods].sort((a, b) =>
        moment(a.start_period, 'YYYY-MM-DD')
            .diff(moment(b.start_period, 'YYYY-MM-DD'))
    )

    for (let i = 0; i < sortedPeriods.length; i++) {
        const current = sortedPeriods[i]

        const start = moment(current.start_period, 'YYYY-MM-DD')
        const end = moment(current.end_period, 'YYYY-MM-DD')

        // ❌ start_period > end_period
        if (start.isAfter(end)) {
            throw new HttpError(
                `Start period lebih besar dari end period pada periode "${current?.name || '-'}"`,
                400
            )
        }

        const next = sortedPeriods[i + 1]
        if (!next) continue

        const nextStart = moment(next.start_period, 'YYYY-MM-DD')

        // ❌ overlap / tabrakan
        if (end.isSameOrAfter(nextStart)) {
            throw new HttpError(
                `Periode "${current?.name || '-'}" bertabrakan dengan periode "${next?.name || '-'}"`,
                400
            )
        }
    }

    return true
}