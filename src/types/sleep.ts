export interface SleepRecord {
  sleep: string // ISO 8601
  wake: string  // ISO 8601
}

export type SleepRecords = Record<string, SleepRecord>
