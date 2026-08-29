import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SleepRecord, SleepRecords } from '../types/sleep'
import { todayKey } from '../utils/time'

interface SleepState {
  records: SleepRecords
  setRecord: (key: string, record: SleepRecord) => void
  deleteRecord: (key: string) => void
  getToday: () => SleepRecord | undefined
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

      setTodaySleep: () => {
        const key = todayKey()
        const existing = get().records[key]
        set((state) => ({
          records: {
            ...state.records,
            [key]: { sleep: new Date().toISOString(), wake: existing?.wake ?? '' },
          },
        }))
      },

      setTodayWake: () => {
        const key = todayKey()
        const existing = get().records[key]
        if (!existing?.sleep) return
        set((state) => ({
          records: {
            ...state.records,
            [key]: { ...existing, wake: new Date().toISOString() },
          },
        }))
      },
    }),
    {
      name: 'sleep_records',
    },
  ),
)
