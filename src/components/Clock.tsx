import { useState, useEffect } from 'react'
import { pad2, timePeriodLabel } from '../utils/time'

export function Clock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const h = now.getHours()
  const m = pad2(now.getMinutes())
  const s = pad2(now.getSeconds())

  return (
    <div className="relative flex w-full flex-col items-center px-6 pt-5">
      {/* Glow */}
      <div
        className="pointer-events-none absolute -top-10 left-1/2 h-40 w-[260px] -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse, oklch(55% 0.08 270 / 0.12) 0%, transparent 70%)',
          animation: 'clock-breath 5s ease-in-out infinite',
        }}
      />
      <div className="font-display text-[72px] font-extralight leading-none tracking-tight tabular-nums text-fg">
        {pad2(h)}:{m}
        <span className="ml-0.5 align-top text-[28px] font-light text-muted">{s}</span>
      </div>
      <div className="mt-1.5 font-mono text-[13px] font-medium tracking-widest text-muted">
        {timePeriodLabel(h)}
      </div>
    </div>
  )
}
