import type { SleepRecord } from '../types/sleep'
import { formatTime, formatDuration } from '../utils/time'

interface StatusCardProps {
  record: SleepRecord | undefined
}

export function StatusCard({ record }: StatusCardProps) {
  const duration = record?.sleep && record?.wake
    ? new Date(record.wake).getTime() - new Date(record.sleep).getTime()
    : 0

  return (
    <>
      {/* Status Card */}
      <div className="mx-auto mt-6 w-[calc(100%-48px)] rounded-2xl border border-fg/10 bg-surface/60 p-5 shadow-lg backdrop-blur-xl">
        <div className="flex items-center justify-between py-2.5">
          <span className="flex items-center gap-2.5 text-[15px] font-medium">
            <span className="h-2 w-2 shrink-0 rounded-full bg-sleep shadow-[0_0_8px_var(--color-sleep-glow)]" />
            入睡时间
          </span>
          <span className={`font-mono text-[17px] font-semibold tracking-tight ${record?.sleep ? 'text-fg' : 'font-normal text-muted'}`}>
            {formatTime(record?.sleep)}
          </span>
        </div>
        <div className="border-t border-border">
          <div className="flex items-center justify-between py-2.5">
            <span className="flex items-center gap-2.5 text-[15px] font-medium">
              <span className="h-2 w-2 shrink-0 rounded-full bg-wake shadow-[0_0_8px_var(--color-wake-glow)]" />
              起床时间
            </span>
            <span className={`font-mono text-[17px] font-semibold tracking-tight ${record?.wake ? 'text-fg' : 'font-normal text-muted'}`}>
              {formatTime(record?.wake)}
            </span>
          </div>
        </div>
      </div>

      {/* Duration */}
      <div className="mt-4 w-full px-6 text-center">
        <div className="font-display text-[36px] font-light tracking-tight text-fg">
          {duration > 0 ? formatDuration(duration) : '--'}
        </div>
        <div className="mt-0.5 text-[13px] text-muted">睡眠时长</div>
      </div>
    </>
  )
}
