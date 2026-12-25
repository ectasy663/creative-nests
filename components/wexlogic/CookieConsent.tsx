'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react'

const STORAGE_KEY = 'wexlogic_cookie_consent'
const OPEN_EVENT = 'wexlogic:open-cookie-settings'

export interface CookiePreferences {
  necessary: true
  analytics: boolean
  preferences: boolean
  updatedAt: string
}

export function openCookieSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT))
  }
}

export function CookieSettingsButton({
  variant = 'footer',
}: {
  variant?: 'footer' | 'button'
}) {
  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={openCookieSettings}
        className="candy-btn-primary"
        style={{ padding: '10px 22px', fontSize: '13px' }}
      >
        <SlidersHorizontal size={14} />
        <span>Manage Cookie Preferences</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={openCookieSettings}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        color: '#64748B',
        fontSize: '13px',
        fontWeight: 600,
        fontFamily: 'inherit',
      }}
      className="hover:text-slate-300"
    >
      Cookie Settings
    </button>
  )
}

function persistConsent(prefs: CookiePreferences) {
  try {
    const serialized = JSON.stringify(prefs)
    localStorage.setItem(STORAGE_KEY, serialized)
    const maxAge = 60 * 60 * 24 * 180 // 180 days
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(serialized)}; path=/; max-age=${maxAge}; SameSite=Lax`
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function CookieConsent() {
  const [mounted, setMounted] = useState(false)
  const [showBanner, setShowBanner] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [savedPrefs, setSavedPrefs] = useState<CookiePreferences | null>(null)
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true)
  const [preferencesEnabled, setPreferencesEnabled] = useState(true)

  useEffect(() => {
    setMounted(true)
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CookiePreferences
        setSavedPrefs(parsed)
        setAnalyticsEnabled(Boolean(parsed.analytics))
        setPreferencesEnabled(Boolean(parsed.preferences))
        setShowBanner(false)
      } else {
        setShowBanner(true)
      }
    } catch {
      setShowBanner(true)
    }

    const handleOpen = () => setShowModal(true)
    window.addEventListener(OPEN_EVENT, handleOpen)
    return () => window.removeEventListener(OPEN_EVENT, handleOpen)
  }, [])

  const saveAndClose = (analytics: boolean, preferences: boolean) => {
    const next: CookiePreferences = {
      necessary: true,
      analytics,
      preferences,
      updatedAt: new Date().toISOString(),
    }
    setSavedPrefs(next)
    setAnalyticsEnabled(analytics)
    setPreferencesEnabled(preferences)
    persistConsent(next)
    setShowBanner(false)
    setShowModal(false)
  }

  return (
    <>
      {process.env.NODE_ENV === 'production' && savedPrefs?.analytics && <Analytics />}

      {/* First-visit Cookie Consent Banner */}
      {mounted && showBanner && !showModal && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            right: '20px',
            maxWidth: '640px',
            zIndex: 9990,
            backgroundColor: '#FFFFFF',
            border: '2px solid #1E293B',
            borderRadius: '20px',
            boxShadow: '6px 6px 0px #1E293B',
            padding: '22px 24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
            <span className="badge-pill badge-yellow" style={{ fontSize: '11px', padding: '4px 12px' }}>
              <Cookie size={13} className="text-[#1E293B]" />
              COOKIE PREFERENCES
            </span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: "var(--font-outfit), system-ui, sans-serif" }}>
              GDPR & Privacy Ready
            </span>
          </div>

          <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#334155', fontWeight: 500, margin: '0 0 16px' }}>
            WexLogic uses strictly necessary storage for core site functionality and optional privacy-friendly analytics to improve performance. Read our{' '}
            <Link href="/cookies" style={{ color: '#7C3AED', fontWeight: 700, textDecoration: 'underline' }}>
              Cookies Policy
            </Link>{' '}
            and{' '}
            <Link href="/privacy-policy" style={{ color: '#7C3AED', fontWeight: 700, textDecoration: 'underline' }}>
              Privacy Policy
            </Link>
            .
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => saveAndClose(true, true)}
              className="candy-btn-primary"
              style={{ padding: '10px 20px', fontSize: '13px' }}
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => saveAndClose(false, false)}
              className="candy-btn-secondary"
              style={{ padding: '10px 18px', fontSize: '13px' }}
            >
              Reject Non-Essential
            </button>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              style={{
                backgroundColor: '#F8FAFC',
                border: '1.5px solid #1E293B',
                borderRadius: '9999px',
                padding: '9px 16px',
                fontSize: '12.5px',
                fontWeight: 700,
                fontFamily: "var(--font-outfit), system-ui, sans-serif",
                color: '#1E293B',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <SlidersHorizontal size={13} />
              <span>Customize</span>
            </button>
          </div>
        </div>
      )}

      {/* Cookie Preferences Modal */}
      {mounted && showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage Cookie Preferences"
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFDF5',
              border: '3px solid #1E293B',
              borderRadius: '24px',
              boxShadow: '10px 10px 0px #1E293B',
              width: '100%',
              maxWidth: '580px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '28px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={20} className="text-[#7C3AED]" />
                <h2 style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '22px', fontWeight: 900, color: '#1E293B', margin: 0 }}>
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => setShowModal(false)}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '9999px',
                  width: '34px',
                  height: '34px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#1E293B',
                }}
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#475569', fontWeight: 500, marginBottom: '20px' }}>
              Control which categories of cookies and browser storage WexLogic may use. Strictly necessary storage cannot be disabled as it powers core site security and your saved consent choice.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              {/* Strictly Necessary */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '15px', fontWeight: 800, color: '#1E293B' }}>
                    Strictly Necessary
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5, marginTop: '2px' }}>
                    Essential for navigation, form security, and saving your cookie consent state.
                  </div>
                </div>
                <span className="badge-pill badge-mint" style={{ fontSize: '10px', padding: '4px 10px', flexShrink: 0 }}>
                  Always Active
                </span>
              </div>

              {/* Performance & Analytics */}
              <label
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '15px', fontWeight: 800, color: '#1E293B' }}>
                    Performance & Analytics
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5, marginTop: '2px' }}>
                    Aggregated Vercel Analytics telemetry to measure page speed and reliability.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  style={{ width: '20px', height: '20px', accentColor: '#8B5CF6', cursor: 'pointer', flexShrink: 0 }}
                />
              </label>

              {/* Functional & UI Preferences */}
              <label
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '15px', fontWeight: 800, color: '#1E293B' }}>
                    Functional & UI Preferences
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.5, marginTop: '2px' }}>
                    Remembers portfolio category filters and interactive modal preferences.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={preferencesEnabled}
                  onChange={(e) => setPreferencesEnabled(e.target.checked)}
                  style={{ width: '20px', height: '20px', accentColor: '#8B5CF6', cursor: 'pointer', flexShrink: 0 }}
                />
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => saveAndClose(false, false)}
                className="candy-btn-secondary"
                style={{ padding: '10px 18px', fontSize: '13px' }}
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => saveAndClose(analyticsEnabled, preferencesEnabled)}
                className="candy-btn-primary"
                style={{ padding: '10px 22px', fontSize: '13px' }}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
