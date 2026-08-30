import { Link } from 'react-router'

interface LayoutProps {
  children: React.ReactNode
  title: string
  backTo?: string
  backLabel?: string
  nextTo?: string
  nextLabel?: string
  headerLeft?: React.ReactNode
  headerRight?: React.ReactNode
}

export function Layout({ children, title, backTo, backLabel, nextTo, nextLabel, headerLeft, headerRight }: LayoutProps) {

  return (
    <div className="flex min-h-full flex-col">
      {/* Header */}
      <div className="flex w-full items-center justify-between px-6 pt-[54px] pb-2">
        {headerLeft ?? (backTo ? (
          <Link
            to={backTo}
            className="flex items-center gap-1 text-[15px] font-medium text-accent no-underline"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-[18px] w-[18px]">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            {backLabel || '返回'}
          </Link>
        ) : (
          <div className="w-12" />
        ))}
        <span className="font-display text-[17px] font-semibold tracking-tight">{title}</span>
        {headerRight ?? (nextTo ? (
          <Link
            to={nextTo}
            className="flex items-center gap-1 text-[13px] font-medium text-accent no-underline"
          >
            {nextLabel}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-[18px] w-[18px]">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </Link>
        ) : (
          <div className="w-12" />
        ))}
      </div>
      {children}
      {/* Spacer for safe area */}
      <div className="h-8" />
    </div>
  )
}
