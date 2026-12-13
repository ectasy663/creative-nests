'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './Logo'
import { useUIStore } from '@/lib/store'
import { ArrowRight } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const pathname = usePathname()
  const isMobileMenuOpen = useUIStore((s) => s.isMobileMenuOpen)
  const toggleMobileMenu = useUIStore((s) => s.toggleMobileMenu)
  const closeMobileMenu = useUIStore((s) => s.closeMobileMenu)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        style={{
          backgroundColor: isScrolled ? 'rgba(26, 26, 26, 0.94)' : '#1A1A1A',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          transition: 'background-color 0.2s ease',
        }}
      >
        <div
          style={{
            maxWidth: '1560px',
            margin: '0 auto',
            width: '100%',
            padding: '0 20px',
            height: 'clamp(62px, 5vw, 72px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
          }}
        >
          {/* Logo Left */}
          <Link
            href="/"
            style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
            onClick={closeMobileMenu}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Logo size={32} />
            </div>
            <span
              style={{
                fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                fontSize: 'clamp(19px, 2.2vw, 22px)',
                fontWeight: 600,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              WexLogic
            </span>
          </Link>

          {/* 5 Centered Text Links */}
          <nav
            className="desktop-nav"
            style={{
              display: 'flex',
              gap: 'clamp(18px, 2vw, 28px)',
              alignItems: 'center',
            }}
            aria-label="Main navigation"
          >
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
              return (
                <Link
                  key={href}
                  href={href}
                  className={`nav-slide-link hover:text-white ${isActive ? 'nav-slide-link-active' : ''}`}
                  style={{
                    fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                    fontSize: 'clamp(14px, 1.15vw, 15.5px)',
                    fontWeight: isActive ? 600 : 500,
                    textDecoration: 'none',
                    color: isActive ? '#FFFFFF' : '#D6D0C4',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Primary Pill Button Right */}
          <div className="desktop-cta" style={{ display: 'flex', alignItems: 'center' }}>
            <Link
              href="/contact"
              className="candy-btn-pink"
              style={{
                padding: '11px 22px',
                fontSize: '14px',
              }}
            >
              <span>Book a Call</span>
              <ArrowRight size={14} strokeWidth={2.2} />
            </Link>
          </div>

          {/* Hamburger button — mobile only */}
          <button
            className="hamburger-btn"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            onClick={toggleMobileMenu}
            style={{
              display: 'none',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: '8px',
              padding: '8px',
              cursor: 'pointer',
              flexDirection: 'column',
              gap: '4px',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
            }}
          >
            <span
              style={{
                width: 18,
                height: 2,
                backgroundColor: '#FFFFFF',
                display: 'block',
                borderRadius: 1,
                transition: 'all 0.2s ease',
                transform: isMobileMenuOpen ? 'rotate(45deg) translateY(4.5px)' : 'none',
              }}
            />
            <span
              style={{
                width: 18,
                height: 2,
                backgroundColor: '#FFFFFF',
                display: 'block',
                borderRadius: 1,
                transition: 'all 0.2s ease',
                opacity: isMobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: 18,
                height: 2,
                backgroundColor: '#FFFFFF',
                display: 'block',
                borderRadius: 1,
                transition: 'all 0.2s ease',
                transform: isMobileMenuOpen ? 'rotate(-45deg) translateY(-4.5px)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 62,
            left: 0,
            right: 0,
            zIndex: 49,
            backgroundColor: '#1A1A1A',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
            padding: '20px 24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                onClick={closeMobileMenu}
                style={{
                  padding: '12px 16px',
                  fontSize: '15px',
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                  borderRadius: '12px',
                  border: isActive ? '1px solid rgba(232, 93, 63, 0.45)' : '1px solid rgba(255, 255, 255, 0.1)',
                  backgroundColor: isActive ? 'rgba(232, 93, 63, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  color: isActive ? '#E85D3F' : '#D6D0C4',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{label}</span>
                {isActive && (
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '999px',
                      backgroundColor: '#E85D3F',
                      display: 'inline-block',
                    }}
                  />
                )}
              </Link>
            )
          })}
          <Link
            href="/contact"
            className="candy-btn-pink"
            onClick={closeMobileMenu}
            style={{
              marginTop: '8px',
              width: '100%',
              justifyContent: 'center',
            }}
          >
            <span>Book a Call</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
