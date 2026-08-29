import { useState, useMemo } from 'react'
import { Layout } from '../components/Layout'
import { useSleepStore } from '../stores/sleepStore'
import {
  pad2, sleepHourMinutes, durationHours,
  getWeekKey, getMonthKey, formatDurationShort,
} from '../utils/time'

type Period = 'day' | 'week' | 'month'

interface AggregatedPoint {
  label: string
  fullLabel: string
  subLabel: string
  sleepHour: number | null
  duration: number | null
}

function useAggregated(period: Period): AggregatedPoint[] {
  const records = useSleepStore((s) => s.records)

  return useMemo(() => {
    const keys = Object.keys(records).sort()
    if (keys.length === 0) return []

    if (period === 'day') {
      const result: AggregatedPoint[] = []
      const now = new Date()
      for (let i = 13; i >= 0; i--) {
        const d = new Date(now)
        d.setDate(d.getDate() - i)
        const key = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
        const rec = records[key]
        if (rec?.sleep && rec?.wake) {
          result.push({
            label: `${parseInt(key.split('-')[2])}`,
            fullLabel: key,
            subLabel: '',
            sleepHour: sleepHourMinutes(rec.sleep),
            duration: durationHours(rec.sleep, rec.wake),
          })
        } else {
          result.push({
            label: `${parseInt(key.split('-')[2])}`,
            fullLabel: key,
            subLabel: '',
            sleepHour: null,
            duration: null,
          })
        }
      }
      return result
    }

    if (period === 'week') {
      const weeks: Record<string, { sleeps: number[]; durations: number[] }> = {}
      keys.forEach((k) => {
        const rec = records[k]
        if (!rec?.sleep || !rec?.wake) return
        const wk = getWeekKey(k)
        if (!weeks[wk]) weeks[wk] = { sleeps: [], durations: [] }
        weeks[wk].sleeps.push(sleepHourMinutes(rec.sleep))
        weeks[wk].durations.push(durationHours(rec.sleep, rec.wake))
      })
      return Object.keys(weeks)
        .sort()
        .slice(-8)
        .map((wk) => {
          const w = weeks[wk]
          const avgSleep = w.sleeps.reduce((a, b) => a + b, 0) / w.sleeps.length
          const avgDur = w.durations.reduce((a, b) => a + b, 0) / w.durations.length
          return {
            label: `${parseInt(wk.split('-')[1])}/${parseInt(wk.split('-')[2])}`,
            fullLabel: wk,
            subLabel: `${w.sleeps.length}天`,
            sleepHour: avgSleep,
            duration: avgDur,
          }
        })
    }

    // month
    const months: Record<string, { sleeps: number[]; durations: number[] }> = {}
    keys.forEach((k) => {
      const rec = records[k]
      if (!rec?.sleep || !rec?.wake) return
      const mk = getMonthKey(k)
      if (!months[mk]) months[mk] = { sleeps: [], durations: [] }
      months[mk].sleeps.push(sleepHourMinutes(rec.sleep))
      months[mk].durations.push(durationHours(rec.sleep, rec.wake))
    })
    return Object.keys(months)
      .sort()
      .slice(-6)
      .map((mk) => {
        const m = months[mk]
        const avgSleep = m.sleeps.reduce((a, b) => a + b, 0) / m.sleeps.length
        const avgDur = m.durations.reduce((a, b) => a + b, 0) / m.durations.length
        return {
          label: `${parseInt(mk.split('-')[1])}月`,
          fullLabel: mk,
          subLabel: `${m.sleeps.length}天`,
          sleepHour: avgSleep,
          duration: avgDur,
        }
      })
  }, [records, period])
}

// ── SVG Bar Chart (Duration) ──
function DurationChart({ data }: { data: AggregatedPoint[] }) {
  const valid = data.filter((d) => d.duration !== null)
  if (valid.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center gap-2">
        <svg className="h-8 w-8 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M3 12h4l3-9 4 18 3-9h4" />
        </svg>
        <span className="text-[13px] text-muted">暂无数据</span>
      </div>
    )
  }

  const W = 300, H = 140
  const PL = 32, PR = 10, PT = 10, PB = 28
  const CW = W - PL - PR, CH = H - PT - PB

  const maxDur = Math.max(...valid.map((d) => d.duration!), 8)
  const niceMax = Math.ceil(maxDur / 2) * 2
  const barW = Math.min(20, (CW / data.length) * 0.6)
  const gap = CW / data.length

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="睡眠时长柱状图">
      {/* Grid */}
      {[0, 1, 2, 3, 4].map((g) => {
        const gy = PT + CH - (g / 4) * CH
        const gv = Math.round(g / 4 * niceMax)
        return (
          <g key={g}>
            <line x1={PL} y1={gy} x2={W - PR} y2={gy} stroke="oklch(28% 0.015 260)" strokeWidth="0.5" />
            <text x={PL - 6} y={gy + 3.5} fill="oklch(58% 0.02 260)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="end">{gv}</text>
          </g>
        )
      })}
      {/* Bars */}
      {data.map((d, i) => {
        const cx = PL + gap * i + gap / 2
        return (
          <g key={i}>
            <text x={cx} y={H - 6} fill="oklch(58% 0.02 260)" fontSize="8" fontFamily="var(--font-body)" textAnchor="middle">{d.label}</text>
            {d.duration !== null && (() => {
              const bh = (d.duration / niceMax) * CH
              const by = PT + CH - bh
              return (
                <>
                  <rect x={cx - barW / 2} y={by} width={barW} height={bh} rx="3" fill="oklch(62% 0.14 250)" opacity="0.85" />
                  {data.length <= 10 && (
                    <text x={cx} y={by - 4} fill="oklch(93% 0.006 260)" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">
                      {formatDurationShort(d.duration)}
                    </text>
                  )}
                </>
              )
            })()}
          </g>
        )
      })}
    </svg>
  )
}

// ── SVG Line Chart (Sleep Time) ──
function SleepTimeChart({ data }: { data: AggregatedPoint[] }) {
  const valid = data.filter((d) => d.sleepHour !== null)
  if (valid.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center gap-2">
        <svg className="h-8 w-8 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M3 12h4l3-9 4 18 3-9h4" />
        </svg>
        <span className="text-[13px] text-muted">暂无数据</span>
      </div>
    )
  }

  const W = 300, H = 140
  const PL = 32, PR = 10, PT = 10, PB = 28
  const CW = W - PL - PR, CH = H - PT - PB

  const minH = 20, maxH = 30
  const mapHour = (h: number) => (h < 12 ? h + 24 : h)
  const fmtHour = (h: number) => `${pad2(Math.floor(h))}:${pad2(Math.round((h - Math.floor(h)) * 60))}`

  const gap = CW / data.length
  const points: { x: number; y: number; hour: number }[] = []

  data.forEach((d, i) => {
    if (d.sleepHour !== null) {
      const cx = PL + gap * i + gap / 2
      const mh = mapHour(d.sleepHour)
      const cy = Math.max(PT, Math.min(PT + CH, PT + ((mh - minH) / (maxH - minH)) * CH))
      points.push({ x: cx, y: cy, hour: d.sleepHour })
    }
  })

  const pathD = points.length > 1
    ? `M ${points.map((p) => `${p.x} ${p.y}`).join(' L ')}`
    : ''

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="入睡时间折线图">
      {/* Grid */}
      {[0, 1, 2, 3, 4].map((g) => {
        const gy = PT + (g / 4) * CH
        const hv = minH + (g / 4) * (maxH - minH)
        const hLabel = Math.floor(hv) % 24
        return (
          <g key={g}>
            <line x1={PL} y1={gy} x2={W - PR} y2={gy} stroke="oklch(28% 0.015 260)" strokeWidth="0.5" />
            <text x={PL - 6} y={gy + 3.5} fill="oklch(58% 0.02 260)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="end">{pad2(hLabel)}:00</text>
          </g>
        )
      })}
      {/* X labels */}
      {data.map((d, i) => (
        <text key={i} x={PL + gap * i + gap / 2} y={H - 6} fill="oklch(58% 0.02 260)" fontSize="8" fontFamily="var(--font-body)" textAnchor="middle">{d.label}</text>
      ))}
      {/* Line */}
      {pathD && (
        <path d={pathD} fill="none" stroke="oklch(68% 0.12 270)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {/* Dots */}
      {points.map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="oklch(68% 0.12 270)" stroke="oklch(15% 0.015 260)" strokeWidth="1.5" />
          {data.length <= 10 && (
            <text x={pt.x} y={pt.y - 8} fill="oklch(93% 0.006 260)" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">{fmtHour(pt.hour)}</text>
          )}
        </g>
      ))}
    </svg>
  )
}

export function HistoryPage() {
  const [period, setPeriod] = useState<Period>('day')
  const data = useAggregated(period)

  const valid = data.filter((d) => d.duration !== null)
  const avgDur = valid.length > 0
    ? valid.reduce((s, d) => s + d.duration!, 0) / valid.length
    : 0
  const avgSleep = valid.length > 0
    ? valid.reduce((s, d) => s + d.sleepHour!, 0) / valid.length
    : 0

  const summaryMap: Record<Period, { title: string; sub: string }> = {
    day: { title: '近两周趋势', sub: `${new Date().getMonth() + 1}月${new Date().getDate()}日 · 最近14天数据` },
    week: { title: '周平均趋势', sub: '最近8周汇总' },
    month: { title: '月平均趋势', sub: '最近6个月汇总' },
  }

  const tabs: { key: Period; label: string }[] = [
    { key: 'day', label: '日' },
    { key: 'week', label: '周' },
    { key: 'month', label: '月' },
  ]

  return (
    <Layout title="历史数据" backTo="/" backLabel="返回" nextTo="/calendar" nextLabel="日历">
      {/* Summary */}
      <div className="mx-auto mt-4 w-[calc(100%-48px)]">
        <div className="font-display text-[22px] font-semibold tracking-tight leading-tight">
          {summaryMap[period].title}
        </div>
        <div className="mt-1.5 text-[13px] text-muted">{summaryMap[period].sub}</div>
      </div>

      {/* Tabs */}
      <div className="mx-auto mt-5 flex w-[calc(100%-48px)] rounded-[10px] border border-border bg-surface p-[3px]">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setPeriod(t.key)}
            className={`h-9 flex-1 rounded-lg border-none font-body text-[13px] font-semibold transition-all active:scale-[0.97] ${
              period === t.key
                ? 'bg-fg/10 text-fg shadow-sm'
                : 'bg-transparent text-muted hover:text-fg hover:bg-fg/5'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="mx-auto mt-4 flex w-[calc(100%-48px)] gap-3">
        <div className="flex-1 rounded-xl border border-fg/10 bg-surface/50 p-3.5 text-center backdrop-blur-md">
          <div className="font-mono text-[22px] font-semibold tracking-tight text-fg">
            {avgDur > 0 ? formatDurationShort(avgDur) : '--'}
          </div>
          <div className="mt-1 text-[11px] tracking-wide text-muted">平均时长</div>
        </div>
        <div className="flex-1 rounded-xl border border-fg/10 bg-surface/50 p-3.5 text-center backdrop-blur-md">
          <div className="font-mono text-[22px] font-semibold tracking-tight text-fg">
            {avgSleep > 0 ? `${pad2(Math.floor(avgSleep))}:${pad2(Math.round((avgSleep - Math.floor(avgSleep)) * 60))}` : '--'}
          </div>
          <div className="mt-1 text-[11px] tracking-wide text-muted">平均入睡</div>
        </div>
        <div className="flex-1 rounded-xl border border-fg/10 bg-surface/50 p-3.5 text-center backdrop-blur-md">
          <div className="font-mono text-[22px] font-semibold tracking-tight text-fg">
            {valid.length || '--'}
          </div>
          <div className="mt-1 text-[11px] tracking-wide text-muted">记录天数</div>
        </div>
      </div>

      {/* Duration Chart */}
      <div className="mx-auto mt-4 w-[calc(100%-48px)] rounded-2xl border border-fg/10 bg-surface/60 p-4.5 shadow-lg backdrop-blur-xl">
        <div className="mb-3.5 flex items-center justify-between">
          <span className="text-sm font-semibold text-fg">睡眠时长</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[11px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />时长
            </span>
          </div>
        </div>
        <DurationChart data={data} />
      </div>

      {/* Sleep Time Chart */}
      <div className="mx-auto mt-4 w-[calc(100%-48px)] rounded-2xl border border-fg/10 bg-surface/60 p-4.5 shadow-lg backdrop-blur-xl">
        <div className="mb-3.5 flex items-center justify-between">
          <span className="text-sm font-semibold text-fg">入睡时间</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[11px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-sleep" />入睡
            </span>
          </div>
        </div>
        <SleepTimeChart data={data} />
      </div>

      <div className="h-10" />
    </Layout>
  )
}
