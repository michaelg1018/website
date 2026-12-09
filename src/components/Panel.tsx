import { useId, type ReactNode } from 'react'

interface PanelProps {
  title: string
  status?: string
  className?: string
  children: ReactNode
}

export default function Panel({ title, status, className = '', children }: PanelProps) {
  const headingId = useId()
  return (
    <section className={`panel ${className}`} aria-labelledby={headingId}>
      <header className="panel-bar">
        <h2 id={headingId} className="panel-title">{title}</h2>
        {status && (
          <span className="panel-status">
            <span className="lamp" aria-hidden="true" />
            {status}
          </span>
        )}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  )
}