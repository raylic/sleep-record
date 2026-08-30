import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SleepRecord, SleepRecords } from '../types/sleep'
import { todayKey, nextDayKey } from '../utils/time'

interface SleepState {
  records: SleepRecords
  setRecord: (key: string, record: SleepRecord) => void
  deleteRecord: (key: string) => void
  getToday: () => SleepRecord | undefined
  getSleepDateKey: () => string
  setTodaySleep: () => void
  setTodayWake: () => void
}

export const useSleepStore = create<SleepState>()(
  persist(
    (set, get) => ({
      records: {},

      setRecord: (key, record) =>
        set((state) => ({
          records: { ...state.records, [key]: record },
        })),

      deleteRecord: (key) =>
        set((state) => {
          const { [key]: _, ...rest } = state.records
          return { records: rest }
        }),

      getToday: () => {
        const key = todayKey()
        return get().records[key]
      },

      getSleepDateKey: () => {
        const now = new Date()
        const utc8Hour = (now.getUTCHours() + 8) % 24
        if (utc8Hour >= 22) {
          return nextDayKey(todayKey())
        }
        return todayKey()
      },

      setTodaySleep: () => {
        const key = get().getSleepDateKey()
        const existing = get().records[key]
        set((state) => ({
          records: {
            ...state.records,
            [key]: { sleep: new Date().toISOString(), wake: existing?.wake ?? '' },
          },
        }))
      },

      setTodayWake: () => {
        const key = get().getSleepDateKey()
        const rec = get().records[key]
        if (!rec?.sleep) return
        set((state) => ({
          records: {
            ...state.records,
            [key]: { ...rec, wake: new Date().toISOString() },
          },
        }))
      },
    }),
    {
      name: 'sleep_records',
    },
  ),
)
