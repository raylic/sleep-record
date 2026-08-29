import type { SleepRecords } from '../types/sleep'
import { pad2 } from './time'

const STORAGE_KEY = 'sleep_records'

const patterns: [number, number, number, number][] = [
  [23, 5, 7, 20], [22, 40, 7, 5], [23, 30, 6, 50], [0, 15, 7, 45],
  [23, 0, 6, 30], [22, 50, 7, 10], [23, 45, 8, 0], [0, 30, 7, 30],
  [23, 15, 6, 55], [22, 30, 7, 15], [23, 55, 7, 40], [0, 0, 7, 0],
  [23, 20, 6, 45], [22, 55, 7, 25], [23, 10, 7, 10], [0, 10, 7, 50],
  [23, 35, 6, 40], [22, 45, 7, 30], [23, 50, 7, 55], [0, 20, 8, 10],
]

export function seedMock(): void {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as SleepRecords
    if (Object.keys(existing).length > 0) return
    const now = new Date()
    const mock: SleepRecords = {}
    for (let i = 1; i <= 20; i++) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const key = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
      const p = patterns[(i - 1) % patterns.length]
      const sleepDate = new Date(d)
      sleepDate.setHours(p[0], p[1], 0, 0)
      if (p[0] < 12) sleepDate.setDate(sleepDate.getDate() - 1)
      const wakeDate = new Date(d)
      wakeDate.setHours(p[2], p[3], 0, 0)
      mock[key] = { sleep: sleepDate.toISOString(), wake: wakeDate.toISOString() }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mock))
  } catch {
    // ignore
  }
}
