import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { Layout } from '../components/Layout'
import { Clock } from '../components/Clock'
import { StatusCard } from '../components/StatusCard'
import { ActionButton } from '../components/ActionButton'
import { HistoryList } from '../components/HistoryList'
import { useToast } from '../components/Toast'
import { useSleepStore } from '../stores/sleepStore'
import { todayKey, nextDayKey, dateLabel, weekdayLabel } from '../utils/time'

export function TrackerPage() {
  const records = useSleepStore((s) => s.records)
  const setTodaySleep = useSleepStore((s) => s.setTodaySleep)
  const setTodayWake = useSleepStore((s) => s.setTodayWake)
  const { show, Toast } = useToast()
  const [dateStr, setDateStr] = useState('')

  const utc8Hour = (new Date().getUTCHours() + 8) % 24
  const sleepDateKey = utc8Hour >= 22 ? nextDayKey(todayKey()) : todayKey()
  const targetRecord = records[sleepDateKey]

  useEffect(() => {
    const update = () => {
      const tk = utc8Hour >= 22 ? nextDayKey(todayKey()) : todayKey()
      const today = todayKey()
      if (tk === today) {
        const now = new Date()
        setDateStr(`${now.getMonth() + 1}月${now.getDate()}日 ${weekdayLabel(tk)}`)
      } else {
        setDateStr(`${dateLabel(tk)} ${weekdayLabel(tk)}`)
      }
    }
    update()
    const timer = setInterval(update, 60000)
    return () => clearInterval(timer)
  }, [])
  const sleepOnly = utc8Hour >= 22 || utc8Hour < 3

  const handleSleep = () => {
    setTodaySleep()
    show('入睡时间已记录')
  }

  const handleWake = () => {
    setTodayWake()
    show('起床时间已记录')
  }

  const headerLeft = <span className="text-[13px] font-medium text-muted">{dateStr}</span>
  const headerRight = (
    <div className="flex items-center gap-3.5">
      <Link to="/calendar" className="flex items-center gap-0.5 text-[13px] font-medium text-accent no-underline">
        日历
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </Link>
      <Link to="/history" className="flex items-center gap-0.5 text-[13px] font-medium text-accent no-underline">
        历史
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </Link>
    </div>
  )

  return (
    <Layout title="睡眠记录" headerLeft={headerLeft} headerRight={headerRight}>
      <Clock />
      <StatusCard record={targetRecord} />

      {/* Action Buttons */}
      <div className="mt-7 flex w-full justify-center gap-4 px-6">
        <ActionButton variant="sleep" disabled={!sleepOnly} onClick={handleSleep} />
        <ActionButton variant="wake" disabled={sleepOnly} onClick={handleWake} />
      </div>

      {/* History */}
      <div className="mx-auto mt-7 w-[calc(100%-48px)]">
        <div className="mb-3 text-[13px] font-semibold uppercase tracking-widest text-muted">
          最近记录
        </div>
        <HistoryList records={records} />
      </div>

      <Toast />
    </Layout>
  )
}
