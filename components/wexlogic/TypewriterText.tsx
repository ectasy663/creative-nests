'use client'

import { useState, useEffect } from 'react'

const phrases = [
  'We Build Digital Experiences',
  'We Engineer Intelligent Solutions',
  'We Plan & Produce Grand Events',
  'We Transform Ideas Into Reality',
  'We Create Powerful Web Platforms',
]

export function TypewriterText() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]
    const typingSpeed = isDeleting ? 38 : 75
    const pauseTime = isDeleting ? 300 : 1800

    if (!isDeleting && displayedText === currentPhrase) {
      const timer = setTimeout(() => setIsDeleting(true), pauseTime)
      return () => clearTimeout(timer)
    }

    if (isDeleting && displayedText === '') {
      setIsDeleting(false)
      setPhraseIndex((prev) => (prev + 1) % phrases.length)
      return
    }

    const timer = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentPhrase.substring(0, prev.length - 1)
          : currentPhrase.substring(0, prev.length + 1)
      )
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, phraseIndex])

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        minHeight: '38px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E0D8',
        borderRadius: '999px',
        padding: '6px 16px 6px 8px',
        maxWidth: '100%',
        boxSizing: 'border-box',
      }}
      aria-live="polite"
    >
      <span
        className="mono-label"
        style={{
          fontSize: '10px',
          fontWeight: 600,
          backgroundColor: '#E85D3F',
          color: '#FFFFFF',
          padding: '4px 10px',
          borderRadius: '999px',
          flexShrink: 0,
        }}
      >
        WEXLOGIC
      </span>
      <span
        style={{
          fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
          fontSize: 'clamp(14px, 2vw, 15.5px)',
          fontWeight: 500,
          color: '#1A1A1A',
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {displayedText}
        <span
          style={{
            display: 'inline-block',
            width: '2px',
            height: '1.1em',
            backgroundColor: '#E85D3F',
            marginLeft: '3px',
            verticalAlign: 'middle',
            animation: 'cursorBlink 1s infinite',
          }}
        />
      </span>
      <style>{`
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
