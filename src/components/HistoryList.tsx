import type { SleepRecords } from '../types/sleep'
import { todayKey, dateLabel, weekdayLabel, formatTime } from '../utils/time'

interface HistoryListProps {
  records: SleepRecords
}

export function HistoryList({ records }: HistoryListProps) {
  const today = todayKey()
  const keys = Object.keys(records)
    .filter((k) => k !== today)
    .sort()
    .reverse()
    .slice(0, 7)

  if (keys.length === 0) {
    return <div className="py-2 text-center text-[13px] text-muted">暂无历史记录</div>
  }

  return (
    <div className="flex flex-col gap-2 pb-10">
      {keys.map((k) => {
        const r = records[k]
        return (
          <div
            key={k}
            className="flex items-center justify-between rounded-xl border border-fg/10 bg-surface/50 px-4 py-3.5 backdrop-blur-sm transition-colors hover:border-fg/15 hover:bg-surface-raised/60"
          >
            <span className="text-[14px] font-medium text-fg">
              {dateLabel(k)} {weekdayLabel(k)}
            </span>
            <span className="font-mono text-[13px] text-muted">
              {formatTime(r.sleep)} <span className="text-border mx-1">→</span> {formatTime(r.wake)}
            </span>
          </div>
        )
      })}
    </div>
  )
}
