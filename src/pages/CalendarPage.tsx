import { useState } from 'react'
import { Layout } from '../components/Layout'
import { useToast } from '../components/Toast'
import { useSleepStore } from '../stores/sleepStore'
import {
  todayKey, dateKey, fullDateLabel,
  isoToTimeValue, timeValueToIso,
} from '../utils/time'

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']

export function CalendarPage() {
  const records = useSleepStore((s) => s.records)
  const setRecord = useSleepStore((s) => s.setRecord)
  const deleteRecord = useSleepStore((s) => s.deleteRecord)
  const { show, Toast } = useToast()

  const now = new Date()
  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [sleepInput, setSleepInput] = useState('')
  const [wakeInput, setWakeInput] = useState('')

  const tk = todayKey()

  // Calendar calculations
  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const startOffset = firstDay === 0 ? 6 : firstDay - 1 // Mon=0
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1) }
    else setViewMonth(viewMonth - 1)
  }

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1) }
    else setViewMonth(viewMonth + 1)
  }

  const openEditor = (key: string) => {
    setSelectedKey(key)
    const rec = records[key]
    setSleepInput(isoToTimeValue(rec?.sleep))
    setWakeInput(isoToTimeValue(rec?.wake))
    setEditorOpen(true)
  }

  const closeEditor = () => {
    setEditorOpen(false)
    setSelectedKey(null)
  }

  const handleSave = () => {
    if (!selectedKey) return
    if (!sleepInput && !wakeInput) {
      deleteRecord(selectedKey)
    } else {
      const existing = records[selectedKey]
      setRecord(selectedKey, {
        sleep: sleepInput ? timeValueToIso(selectedKey, sleepInput, wakeInput || undefined) : existing?.sleep ?? '',
        wake: wakeInput ? timeValueToIso(selectedKey, wakeInput) : existing?.wake ?? '',
      })
    }
    closeEditor()
    show('已保存')
  }

  const handleDelete = () => {
    if (!selectedKey) return
    deleteRecord(selectedKey)
    closeEditor()
    show('已删除')
  }

  const isNew = selectedKey ? !records[selectedKey]?.sleep && !records[selectedKey]?.wake : true

  return (
    <Layout
      title="睡眠日历"
      backTo="/"
      backLabel="返回"
      nextTo="/history"
      nextLabel="历史"
    >
      {/* Month Navigation */}
      <div className="mx-auto mt-3 flex w-[calc(100%-48px)] items-center justify-between">
        <button onClick={prevMonth} className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-surface transition-colors hover:bg-surface-raised active:scale-95">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span className="font-display text-lg font-semibold tracking-tight">
          {viewYear}年{viewMonth + 1}月
        </span>
        <button onClick={nextMonth} className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-surface transition-colors hover:bg-surface-raised active:scale-95">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="mx-auto mt-4 w-[calc(100%-48px)]">
        {/* Weekday headers */}
        <div className="mb-2 grid grid-cols-7 gap-1">
          {WEEKDAYS.map((d) => (
            <div key={d} className="py-1 text-center text-[11px] font-semibold tracking-widest text-muted">
              {d}
            </div>
          ))}
        </div>
        {/* Date cells */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startOffset }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square rounded-xl" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const d = i + 1
            const key = dateKey(viewYear, viewMonth, d)
            const rec = records[key]
            const isToday = key === tk
            const isSelected = key === selectedKey

            let dotClass = ''
            if (rec?.sleep && rec?.wake) {
              dotClass = 'bg-sleep shadow-[0_0_6px_var(--color-sleep-glow)]'
            } else if (rec?.sleep || rec?.wake) {
              dotClass = 'bg-wake shadow-[0_0_6px_var(--color-wake-glow)]'
            }

            return (
              <button
                key={d}
                onClick={() => openEditor(key)}
                className={`relative flex aspect-square flex-col items-center justify-center rounded-xl border-none transition-colors ${
                  isSelected
                    ? 'bg-accent shadow-[0_2px_12px_var(--color-accent-glow)]'
                    : isToday
                      ? 'border border-accent bg-surface'
                      : 'hover:bg-surface'
                }`}
              >
                <span className={`text-[14px] font-medium ${isSelected ? 'text-bg' : 'text-fg'}`}>
                  {d}
                </span>
                {dotClass && (
                  <span className={`mt-1 h-[5px] w-[5px] rounded-full ${dotClass} ${isSelected ? 'bg-bg! shadow-none!' : ''}`} />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Editor Overlay */}
      {editorOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 transition-opacity"
            onClick={closeEditor}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-[480px] rounded-t-[20px] border-t border-border bg-surface px-6 pb-10 pt-5 transition-transform">
            <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-border" />
            <div className="font-display text-lg font-semibold tracking-tight">
              {isNew ? '添加记录' : '编辑记录'}
            </div>
            <div className="mt-1 text-[13px] text-muted">
              {selectedKey ? fullDateLabel(selectedKey) : ''}
            </div>

            <div className="mt-5 flex items-center gap-3.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-sleep shadow-[0_0_6px_var(--color-sleep-glow)]" />
              <span className="min-w-[56px] text-[15px] font-medium">入睡</span>
              <input
                type="time"
                value={sleepInput}
                onChange={(e) => setSleepInput(e.target.value)}
                className="h-11 flex-1 rounded-[10px] border border-border bg-bg px-3.5 font-mono text-[17px] font-medium text-fg outline-none transition-colors focus:border-accent focus:shadow-[0_0_0_3px_var(--color-accent-glow)]"
              />
            </div>

            <div className="mt-3.5 flex items-center gap-3.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-wake shadow-[0_0_6px_var(--color-wake-glow)]" />
              <span className="min-w-[56px] text-[15px] font-medium">起床</span>
              <input
                type="time"
                value={wakeInput}
                onChange={(e) => setWakeInput(e.target.value)}
                className="h-11 flex-1 rounded-[10px] border border-border bg-bg px-3.5 font-mono text-[17px] font-medium text-fg outline-none transition-colors focus:border-accent focus:shadow-[0_0_0_3px_var(--color-accent-glow)]"
              />
            </div>

            <div className="mt-5 flex gap-3">
              {!isNew && (
                <button
                  onClick={handleDelete}
                  className="h-12 flex-1 rounded-xl border border-border bg-transparent text-[15px] font-semibold text-danger transition-colors hover:border-danger"
                >
                  删除
                </button>
              )}
              <button
                onClick={handleSave}
                className="h-12 flex-1 rounded-xl border-none bg-accent text-[15px] font-semibold text-bg transition-opacity hover:opacity-90 active:scale-[0.97]"
              >
                保存
              </button>
            </div>
          </div>
        </>
      )}

      <Toast />
    </Layout>
  )
}
