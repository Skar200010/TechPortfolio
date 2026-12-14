const MONTHS = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
]

export function getIstNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type) => Number(parts.find((part) => part.type === type)?.value ?? 0)
  const year = get('year')
  const month = get('month') - 1
  const day = get('day')
  const hours = get('hour')
  const minutes = get('minute')
  const seconds = get('second')
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay()
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()

  return {
    year,
    month,
    day,
    monthName: MONTHS[month] ?? '',
    firstWeekday,
    daysInMonth,
    hours,
    minutes,
    seconds,
    label: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    dateKey: `${year}-${month}-${day}`,
  }
}
