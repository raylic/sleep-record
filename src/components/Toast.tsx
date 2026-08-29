import { useState, useCallback, useRef } from 'react'

export function useToast() {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<number>(0)

  const show = useCallback((msg: string) => {
    setMessage(msg)
    setVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setVisible(false), 2000)
  }, [])

  const Toast = () => (
    <div
      className={`fixed bottom-[100px] left-1/2 -translate-x-1/2 z-50 whitespace-nowrap rounded-xl border border-border/30 bg-surface-raised/70 px-5 py-3 text-sm font-medium text-fg shadow-lg backdrop-blur-xl transition-all duration-250 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5 pointer-events-none'}`}
    >
      {message}
    </div>
  )

  return { show, Toast }
}
