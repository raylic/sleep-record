export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function todayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

export function nextDayKey(key: string): string {
  const d = new Date(key + 'T12:00:00')
  d.setDate(d.getDate() + 1)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

export function dateKey(y: number, m: number, d: number): string {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`
}

export function formatTime(isoStr: string | undefined): string {
  if (!isoStr) return '--:--'
  const d = new Date(isoStr)
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

export function formatDuration(ms: number): string {
  if (ms <= 0) return '--'
  const h = Math.floor(ms / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  return `${h} 小时 ${m} 分钟`
}

export function formatDurationShort(hours: number): string {
  const hh = Math.floor(hours)
  const mm = Math.round((hours - hh) * 60)
  if (hh === 0) return `${mm}分`
  if (mm === 0) return `${hh}时`
  return `${hh}时${mm}分`
}

export function dateLabel(key: string): string {
  const parts = key.split('-')
  return `${parseInt(parts[1])}月${parseInt(parts[2])}日`
}

export function weekdayLabel(key: string): string {
  const d = new Date(key + 'T00:00:00')
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[d.getDay()]
}

export function fullDateLabel(key: string): string {
  const parts = key.split('-')
  return `${parseInt(parts[0])}年${parseInt(parts[1])}月${parseInt(parts[2])}日 ${weekdayLabel(key)}`
}

export function isoToTimeValue(isoStr: string | undefined): string {
  if (!isoStr) return ''
  const d = new Date(isoStr)
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

export function timeValueToIso(key: string, timeVal: string, wakeTimeVal?: string): string {
  const parts = timeVal.split(':')
  const h = parseInt(parts[0], 10)
  const m = parseInt(parts[1], 10)
  const d = new Date(key + 'T00:00:00')
  d.setHours(h, m, 0, 0)
  if (wakeTimeVal && timeVal >= wakeTimeVal) {
    d.setDate(d.getDate() - 1)
  }
  return d.toISOString()
}

export function sleepHourMinutes(isoStr: string): number {
  const d = new Date(isoStr)
  return d.getHours() + d.getMinutes() / 60
}

export function durationHours(sleepIso: string, wakeIso: string): number {
  return (new Date(wakeIso).getTime() - new Date(sleepIso).getTime()) / 3600000
}

export function getWeekKey(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  const dayOfWeek = d.getDay() || 7
  d.setDate(d.getDate() - dayOfWeek + 1)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

export function getMonthKey(dateStr: string): string {
  return dateStr.substring(0, 7)
}

export function timePeriodLabel(h: number): string {
  if (h < 6) return '凌晨'
  if (h < 12) return '上午'
  if (h < 18) return '下午'
  return '晚上'
}
