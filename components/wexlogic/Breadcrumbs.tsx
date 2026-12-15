import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  name: string
  href?: string
}

export function Breadcrumbs({
  items,
  badge,
  badgeClass = 'badge-violet',
}: {
  items: BreadcrumbItem[]
  badge?: React.ReactNode
  badgeClass?: string
}) {
  const trail: BreadcrumbItem[] = [{ name: 'Home', href: '/' }, ...items]

  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '28px',
        flexWrap: 'wrap',
      }}
    >
      <nav aria-label="Breadcrumb">
        <ol
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '6px',
            listStyle: 'none',
            padding: '6px 14px',
            margin: 0,
            backgroundColor: '#FFFFFF',
            border: '2px solid #1E293B',
            borderRadius: '9999px',
            boxShadow: '3px 3px 0px #1E293B',
            fontFamily: 'var(--font-outfit), system-ui, sans-serif',
            fontSize: '12px',
            fontWeight: 700,
          }}
        >
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1
            return (
              <li
                key={`${item.name}-${idx}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                {idx > 0 && <ChevronRight size={13} strokeWidth={2.5} color="#64748B" aria-hidden="true" />}
                {isLast || !item.href ? (
                  <span aria-current={isLast ? 'page' : undefined} style={{ color: '#8B5CF6', fontWeight: 800 }}>
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    style={{ color: '#1E293B', textDecoration: 'none' }}
                    className="hover:underline"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>

      {badge && <span className={`badge-pill ${badgeClass}`}>{badge}</span>}
    </div>
  )
}
