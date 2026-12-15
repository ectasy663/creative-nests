'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Phone, AtSign, MapPin, Sparkles, RotateCcw } from 'lucide-react'

const PHONE_DISPLAY = '+91 77372 97548'
const PHONE_TEL = '+917737297548'
const WHATSAPP = '917737297548'
const EMAIL = 'info@wexlogic.com'
const INSTAGRAM = 'https://www.instagram.com/wexlogicofficial?utm_source=qr&igsh=cGo5dmxuaDJqejdy'

const SERVICES = [
  'CGI & VFX Ads', 'Reels & Video', 'Website / App', 'Branding & Design', 'Event Planning',
  'Meta Ads', 'SEO', 'CRM / ERP', 'Instagram Automation', 'Something else',
]
const TIMELINES = ['ASAP', 'This month', '1–3 months', 'Just exploring']
const BUDGETS = ['Under ₹25k', '₹25k – ₹75k', '₹75k – ₹2L', '₹2L+', 'Not sure yet']
const CONTACT_VIA = ['WhatsApp', 'Call', 'Email'] as const
type ContactVia = typeof CONTACT_VIA[number]

const COLORS = ['#8B5CF6', '#F472B6', '#34D399', '#FBBF24']

function Chip({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="qb-chip"
      style={{ backgroundColor: active ? color : '#FFFFFF', color: active && color === '#8B5CF6' ? '#FFFFFF' : '#1E293B' }}
    >
      {active && <CheckCircle2 size={14} strokeWidth={3} />}
      {label}
    </button>
  )
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="qb-step">
      <legend className="qb-legend">
        <span className="qb-num" style={{ backgroundColor: COLORS[(n - 1) % COLORS.length] }}>{n}</span>
        {title}
        {hint && <span className="qb-hint">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  )
}

export function QuickBrief() {
  const [services, setServices] = useState<string[]>([])
  const [timeline, setTimeline] = useState('')
  const [budget, setBudget] = useState('')
  const [via, setVia] = useState<ContactVia>('WhatsApp')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  const toggleService = (s: string) =>
    setServices(prev => (prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]))

  const phoneDigits = phone.replace(/\D/g, '')
  const phoneOk = phoneDigits.length >= 10
  const emailOk = /\S+@\S+\.\S+/.test(email)
  const needsEmail = via === 'Email'

  // Progress across the four steps
  const progress = useMemo(() => {
    let done = 0
    if (services.length) done++
    if (timeline) done++
    if (name.trim() && (needsEmail ? emailOk : phoneOk)) done++
    if (budget || note.trim()) done++
    return Math.round((done / 4) * 100)
  }, [services, timeline, budget, name, note, needsEmail, emailOk, phoneOk])

  const briefText = useMemo(() => {
    const lines = [
      `Hi WexLogic! I'm ${name.trim() || '…'}.`,
      `I need help with: ${services.length ? services.join(', ') : '…'}`,
      `Timeline: ${timeline || '…'}`,
    ]
    if (budget) lines.push(`Budget: ${budget}`)
    if (note.trim()) lines.push(`Details: ${note.trim()}`)
    return lines.join('\n')
  }, [name, services, timeline, budget, note])

  const whatsappHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(briefText)}`

  const reset = () => {
    setServices([]); setTimeline(''); setBudget(''); setVia('WhatsApp')
    setName(''); setPhone(''); setEmail(''); setNote(''); setStatus('idle'); setError('')
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!name.trim()) return setError('Add your name so we know who to reply to.')
    if (needsEmail && !emailOk) return setError('Add a valid email, or choose WhatsApp / Call instead.')
    if (!needsEmail && !phoneOk) return setError('Add a 10-digit phone number, or choose Email instead.')
    if (!services.length) return setError('Pick at least one thing you need help with.')

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: `Quick brief: ${services.join(', ')}`,
          message: `${briefText}\nPreferred contact: ${via}${phone.trim() ? `\nPhone: ${phone.trim()}` : ''}${email.trim() ? `\nEmail: ${email.trim()}` : ''}`,
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="qb-section">
      <style>{`
        .qb-section {
          position: relative; overflow: hidden;
          background: #FFD23F; border-bottom: 2px solid #1E293B;
          padding: 36px 16px 56px;
        }
        .qb-section::before {
          content: ''; position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(rgba(30,41,59,0.14) 1.2px, transparent 1.6px);
          background-size: 22px 22px;
        }
        .qb-wrap { position: relative; max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px; align-items: start; }
        .qb-title { font-family: var(--font-outfit), system-ui, sans-serif; font-weight: 900; color: #1E293B; font-size: clamp(34px, 4.6vw, 58px); line-height: 1.05; letter-spacing: -1px; margin: 14px 0 12px; }
        .qb-title em { font-style: normal; background: #FFFFFF; border: 3px solid #1E293B; border-radius: 14px; padding: 0 12px; box-shadow: 5px 5px 0 #1E293B; display: inline-block; transform: rotate(-2deg); }
        .qb-lead { font-size: 16px; line-height: 1.6; color: #1E293B; font-weight: 600; max-width: 440px; margin: 0 0 22px; }

        .qb-channels { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 22px; }
        .qb-channel {
          display: flex; align-items: center; gap: 10px; padding: 12px 14px; text-decoration: none;
          background: #FFFFFF; color: #1E293B; border: 2px solid #1E293B; border-radius: 14px; box-shadow: 4px 4px 0 #1E293B;
          font-family: var(--font-outfit), system-ui, sans-serif; transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .qb-channel:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 #1E293B; }
        .qb-channel-icon { width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; border: 2px solid #1E293B; display: flex; align-items: center; justify-content: center; }
        .qb-channel b { display: block; font-size: 13px; font-weight: 900; }
        .qb-channel small { display: block; font-size: 11px; font-weight: 600; color: #475569; word-break: break-all; }

        .qb-ticket {
          position: relative; background: #1E293B; color: #FFFDF5; border-radius: 16px; border: 2px solid #1E293B;
          box-shadow: 6px 6px 0 #8B5CF6; padding: 18px 18px 16px; transform: rotate(-1.5deg);
        }
        .qb-ticket::before, .qb-ticket::after {
          content: ''; position: absolute; top: 50%; width: 18px; height: 18px; margin-top: -9px; border-radius: 50%; background: #FFD23F; border: 2px solid #1E293B;
        }
        .qb-ticket::before { left: -11px; }
        .qb-ticket::after { right: -11px; }
        .qb-ticket-head { display: flex; justify-content: space-between; align-items: center; font-family: var(--font-outfit), system-ui, sans-serif; font-size: 11px; font-weight: 900; letter-spacing: 1.5px; text-transform: uppercase; color: #FBBF24; margin-bottom: 10px; }
        .qb-ticket pre { margin: 0; white-space: pre-wrap; font-family: var(--font-plus-jakarta), system-ui, sans-serif; font-size: 13px; line-height: 1.6; color: #FFFDF5; }
        .qb-bar { height: 8px; border-radius: 9999px; background: rgba(255,255,255,0.15); overflow: hidden; margin-top: 12px; }
        .qb-bar span { display: block; height: 100%; background: linear-gradient(90deg, #F472B6, #FBBF24, #34D399); transition: width 0.3s ease; }

        .qb-card { background: #FFFFFF; border: 2px solid #1E293B; border-radius: 22px; box-shadow: 10px 10px 0 #1E293B; padding: clamp(18px, 3vw, 30px); }
        .qb-card-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 8px; flex-wrap: wrap; }
        .qb-card-head h2 { margin: 0; font-family: var(--font-outfit), system-ui, sans-serif; font-size: 22px; font-weight: 900; color: #1E293B; }
        .qb-time { font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; background: #ECFDF5; color: #065F46; border: 2px solid #1E293B; border-radius: 9999px; padding: 4px 10px; }

        .qb-step { border: 0; padding: 0; margin: 0; padding-top: 18px; border-top: 2px dashed #E2E8F0; margin-top: 18px; min-width: 0; }
        .qb-step:first-of-type { border-top: 0; margin-top: 6px; }
        .qb-legend { display: flex; align-items: center; gap: 10px; padding: 0; margin-bottom: 12px; font-family: var(--font-outfit), system-ui, sans-serif; font-size: 15px; font-weight: 900; color: #1E293B; }
        .qb-num { width: 26px; height: 26px; border-radius: 50%; border: 2px solid #1E293B; color: #1E293B; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .qb-hint { font-family: var(--font-plus-jakarta), system-ui, sans-serif; font-size: 12px; font-weight: 600; color: #94A3B8; }
        .qb-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .qb-chip {
          display: inline-flex; align-items: center; gap: 6px; cursor: pointer;
          padding: 8px 14px; border-radius: 9999px; border: 2px solid #1E293B;
          font-family: var(--font-outfit), system-ui, sans-serif; font-size: 13px; font-weight: 800;
          box-shadow: 2px 2px 0 #1E293B; transition: transform 0.12s ease, box-shadow 0.12s ease;
        }
        .qb-chip:hover { transform: translate(-1px, -1px); box-shadow: 3px 3px 0 #1E293B; }
        .qb-chip:focus-visible { outline: 3px solid #8B5CF6; outline-offset: 2px; }
        .qb-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
        .qb-fields .full { grid-column: 1 / -1; }
        .qb-input {
          width: 100%; box-sizing: border-box; padding: 12px 14px; border-radius: 12px; border: 2px solid #CBD5E1;
          font-family: var(--font-plus-jakarta), system-ui, sans-serif; font-size: 15px; font-weight: 500; color: #1E293B; background: #FFFFFF; outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .qb-input:focus { border-color: #8B5CF6; box-shadow: 3px 3px 0 #8B5CF6; }
        .qb-input::placeholder { color: #94A3B8; }
        .qb-label { display: block; font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #1E293B; margin-bottom: 6px; font-family: var(--font-outfit), system-ui, sans-serif; }
        .qb-label i { font-style: normal; color: #94A3B8; text-transform: none; letter-spacing: 0; font-weight: 600; }
        .qb-error { margin-top: 14px; padding: 10px 14px; border-radius: 12px; background: #FFF1F2; border: 2px solid #F472B6; color: #9F1239; font-size: 13px; font-weight: 700; }
        .qb-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; align-items: center; }
        .qb-btn {
          display: inline-flex; align-items: center; gap: 10px; cursor: pointer; text-decoration: none;
          padding: 13px 20px; border-radius: 9999px; border: 2px solid #1E293B; box-shadow: 4px 4px 0 #1E293B;
          font-family: var(--font-outfit), system-ui, sans-serif; font-size: 15px; font-weight: 900;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .qb-btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 #1E293B; }
        .qb-btn[disabled] { opacity: 0.6; cursor: wait; }
        .qb-or { font-size: 12px; font-weight: 700; color: #64748B; }
        .qb-done { text-align: center; padding: 28px 8px; }
        .qb-done h2 { font-family: var(--font-outfit), system-ui, sans-serif; font-size: 28px; font-weight: 900; color: #1E293B; margin: 14px 0 8px; }
        .qb-done p { color: #475569; font-size: 15px; line-height: 1.6; margin: 0 auto 20px; max-width: 420px; }

        @media (max-width: 960px) {
          .qb-wrap { grid-template-columns: 1fr; }
          .qb-ticket { transform: none; }
        }
        @media (max-width: 520px) {
          .qb-channels, .qb-fields { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="qb-wrap">
        {/* Left: pitch, direct channels and live brief ticket */}
        <div>
          <span className="badge-pill" style={{ backgroundColor: '#FFFFFF', color: '#1E293B', boxShadow: '3px 3px 0 #1E293B' }}>
            <Sparkles size={13} /> Get in touch
          </span>
          <h1 className="qb-title">
            Tell us what you need in <em>30 seconds.</em>
          </h1>
          <p className="qb-lead">
            Tap a few options instead of writing a long email. We&apos;ll reply on the channel you choose.
          </p>

          <div className="qb-channels">
            <a className="qb-channel" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
              <span className="qb-channel-icon" style={{ background: '#34D399' }}><MessageCircle size={18} /></span>
              <span><b>WhatsApp</b><small>{PHONE_DISPLAY}</small></span>
            </a>
            <a className="qb-channel" href={`tel:${PHONE_TEL}`}>
              <span className="qb-channel-icon" style={{ background: '#FBBF24' }}><Phone size={18} /></span>
              <span><b>Call us</b><small>{PHONE_DISPLAY}</small></span>
            </a>
            <a className="qb-channel" href={`mailto:${EMAIL}`}>
              <span className="qb-channel-icon" style={{ background: '#C4B5FD' }}><Mail size={18} /></span>
              <span><b>Email</b><small>{EMAIL}</small></span>
            </a>
            <a className="qb-channel" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <span className="qb-channel-icon" style={{ background: '#F9A8D4' }}><AtSign size={18} /></span>
              <span><b>Instagram</b><small>@wexlogicofficial</small></span>
            </a>
          </div>

          <div className="qb-ticket" aria-live="polite">
            <div className="qb-ticket-head">
              <span>Your brief</span>
              <span>{progress}% ready</span>
            </div>
            <pre>{briefText}</pre>
            <div className="qb-bar"><span style={{ width: `${progress}%` }} /></div>
          </div>

          <p style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '22px', fontSize: '13px', fontWeight: 700, color: '#1E293B' }}>
            <MapPin size={16} /> Rajasthan studio · working with clients everywhere
          </p>
        </div>

        {/* Right: the quick brief form */}
        <div className="qb-card">
          {status === 'sent' ? (
            <div className="qb-done">
              <CheckCircle2 size={56} color="#34D399" strokeWidth={2.5} />
              <h2>Brief received!</h2>
              <p>
                Thanks{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}. We&apos;ll get back to you by {via === 'Email' ? 'email' : via === 'Call' ? 'phone' : 'WhatsApp'}.
                Want to speed things up? Send the same brief on WhatsApp right now.
              </p>
              <div className="qb-actions" style={{ justifyContent: 'center' }}>
                <a className="qb-btn" href={whatsappHref} target="_blank" rel="noopener noreferrer" style={{ background: '#34D399', color: '#1E293B' }}>
                  <MessageCircle size={18} /> Send on WhatsApp
                </a>
                <button type="button" className="qb-btn" onClick={reset} style={{ background: '#FFFFFF', color: '#1E293B' }}>
                  <RotateCcw size={16} /> New brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="qb-card-head">
                <h2>Quick project brief</h2>
                <span className="qb-time">⏱ About 30 seconds</span>
              </div>

              <Step n={1} title="What do you need?" hint="Pick all that apply">
                <div className="qb-chips">
                  {SERVICES.map((s, i) => (
                    <Chip key={s} label={s} active={services.includes(s)} onClick={() => toggleService(s)} color={COLORS[i % COLORS.length]} />
                  ))}
                </div>
              </Step>

              <Step n={2} title="When do you want to start?">
                <div className="qb-chips">
                  {TIMELINES.map(t => (
                    <Chip key={t} label={t} active={timeline === t} onClick={() => setTimeline(timeline === t ? '' : t)} color="#F472B6" />
                  ))}
                </div>
              </Step>

              <Step n={3} title="How should we reach you?">
                <div className="qb-chips">
                  {CONTACT_VIA.map(v => (
                    <Chip key={v} label={v} active={via === v} onClick={() => setVia(v)} color="#34D399" />
                  ))}
                </div>
                <div className="qb-fields">
                  <div className="full">
                    <label className="qb-label" htmlFor="qb-name">Your name</label>
                    <input id="qb-name" className="qb-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Priya Sharma" autoComplete="name" />
                  </div>
                  <div>
                    <label className="qb-label" htmlFor="qb-phone">Phone / WhatsApp {needsEmail && <i>(optional)</i>}</label>
                    <input id="qb-phone" className="qb-input" type="tel" inputMode="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" autoComplete="tel" />
                  </div>
                  <div>
                    <label className="qb-label" htmlFor="qb-email">Email {!needsEmail && <i>(optional)</i>}</label>
                    <input id="qb-email" className="qb-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" />
                  </div>
                </div>
              </Step>

              <Step n={4} title="Anything else?" hint="Optional">
                <div className="qb-chips" style={{ marginBottom: '12px' }}>
                  {BUDGETS.map(b => (
                    <Chip key={b} label={b} active={budget === b} onClick={() => setBudget(budget === b ? '' : b)} color="#8B5CF6" />
                  ))}
                </div>
                <textarea
                  className="qb-input"
                  rows={3}
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="A line or two about your brand, event or idea (optional)"
                  style={{ resize: 'vertical' }}
                />
              </Step>

              {error && <div className="qb-error" role="alert">{error}</div>}
              {status === 'error' && (
                <div className="qb-error" role="alert">
                  Something went wrong sending the form. Please try again, or send your brief on WhatsApp.
                </div>
              )}

              <div className="qb-actions">
                <button type="submit" className="qb-btn" disabled={status === 'sending'} style={{ background: '#8B5CF6', color: '#FFFFFF' }}>
                  {status === 'sending' ? 'Sending…' : 'Send brief'} <ArrowRight size={18} strokeWidth={3} />
                </button>
                <span className="qb-or">or</span>
                <a className="qb-btn" href={whatsappHref} target="_blank" rel="noopener noreferrer" style={{ background: '#34D399', color: '#1E293B' }}>
                  <MessageCircle size={18} /> Send on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
