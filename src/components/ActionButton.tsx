import { useRef } from 'react'

interface ActionButtonProps {
  variant: 'sleep' | 'wake'
  disabled?: boolean
  onClick: () => void
}

export function ActionButton({ variant, disabled, onClick }: ActionButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return
    // Ripple
    const btn = btnRef.current!
    const rect = btn.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`
    btn.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove())
    onClick()
  }

  const isSleep = variant === 'sleep'

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      disabled={disabled}
      className={`relative flex h-[120px] max-w-[160px] flex-1 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[20px] border-none font-body text-[15px] font-semibold tracking-tight transition-all active:scale-96 disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none ${
        isSleep
          ? 'bg-sleep text-bg shadow-[0_4px_24px_var(--color-sleep-glow),0_1px_3px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_32px_var(--color-sleep-glow),0_2px_6px_rgba(0,0,0,0.2)]'
          : 'bg-wake text-bg shadow-[0_4px_24px_var(--color-wake-glow),0_1px_3px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_32px_var(--color-wake-glow),0_2px_6px_rgba(0,0,0,0.2)]'
      }`}
    >
      {isSleep ? (
        <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none">
          <path d="M30.5 21.5A14.5 14.5 0 0 1 14.5 5.5 12 12 0 1 0 30.5 21.5Z" fill="currentColor" opacity="0.9" />
        </svg>
      ) : (
        <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="7" fill="currentColor" opacity="0.9" />
          <path d="M18 5v3M18 28v3M5 18h3M28 18h3M9.1 9.1l2.1 2.1M24.8 24.8l2.1 2.1M9.1 26.9l2.1-2.1M24.8 11.2l2.1-2.1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
      <span>{isSleep ? '入睡' : '起床'}</span>
    </button>
  )
}
