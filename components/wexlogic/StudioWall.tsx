'use client'

import { useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import { WorkProject } from '@/lib/db'
import { useUIStore } from '@/lib/store'

export interface StudioWallItem {
  project: WorkProject
  /** Small thumbnail shown on the print */
  thumb: string
  /** Optional muted clip that plays while the print is hovered */
  previewVideo?: string
}

const TILTS = [-2.6, 1.9, -1.4, 2.3]
const TAPES = ['#FFFFFF', '#F472B6', '#8B5CF6', '#34D399']

function WallPrint({ item, index }: { item: StudioWallItem; index: number }) {
  const setActiveProject = useUIStore(state => state.setActiveProject)
  const [hovered, setHovered] = useState(false)
  const { project, thumb, previewVideo } = item
  const tilt = TILTS[index % TILTS.length]

  return (
    <button
      type="button"
      className="wall-print"
      onClick={() => setActiveProject(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={`Open ${project.title}`}
      style={{ ['--tilt' as string]: `${tilt}deg`, animationDelay: `${index * 90}ms` }}
    >
      {/* Masking tape */}
      <span className="wall-tape" style={{ backgroundColor: TAPES[index % TAPES.length] }} aria-hidden="true" />

      <span className="wall-photo">
        <img
          src={encodeURI(thumb)}
          alt={`${project.title} — ${project.category} preview`}
          width={400}
          height={300}
          loading="lazy"
          decoding="async"
        />
        {previewVideo && hovered && (
          <video src={encodeURI(previewVideo)} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        )}
        {previewVideo && (
          <span className="wall-play" aria-hidden="true">
            <Play size={16} strokeWidth={3} fill="currentColor" />
          </span>
        )}
      </span>

      <span className="wall-caption">
        <span className="wall-index">No. {String(index + 1).padStart(2, '0')}</span>
        <span className="wall-title">{project.title}</span>
        <span className="wall-category">{project.category}</span>
      </span>
    </button>
  )
}

export function StudioWall({ items }: { items: StudioWallItem[] }) {
  if (items.length === 0) return null

  return (
    <div style={{ maxWidth: '1560px', margin: '28px auto 0', width: '100%', padding: '0 6px', boxSizing: 'border-box', position: 'relative', zIndex: 10 }}>
      <style>{`
        .wall-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
          font-family: var(--font-outfit), system-ui, sans-serif;
        }
        .wall-head h2 {
          margin: 0;
          font-size: clamp(18px, 2.2vw, 24px);
          font-weight: 900;
          color: #1E293B;
          letter-spacing: -0.5px;
        }
        .wall-head h2 em {
          font-style: normal;
          background: #FFFFFF;
          border: 2px solid #1E293B;
          border-radius: 8px;
          padding: 0 8px;
          box-shadow: 2px 2px 0 #1E293B;
        }
        .wall-head a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 800;
          color: #1E293B;
          text-decoration: none;
          border-bottom: 2px solid #8B5CF6;
        }
        .wall-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(14px, 2.4vw, 32px);
          padding: 10px 4px 6px;
        }
        @keyframes wallPin {
          from { opacity: 0; transform: translateY(-18px) rotate(calc(var(--tilt) * 3)); }
          to { opacity: 1; transform: rotate(var(--tilt)); }
        }
        .wall-print {
          position: relative;
          display: flex;
          flex-direction: column;
          text-align: left;
          padding: 10px 10px 12px;
          background: #FFFFFF;
          border: 2px solid #1E293B;
          border-radius: 6px;
          box-shadow: 5px 5px 0 #1E293B;
          cursor: pointer;
          transform: rotate(var(--tilt));
          animation: wallPin 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
          font: inherit;
          color: inherit;
        }
        .wall-print:hover, .wall-print:focus-visible {
          transform: rotate(0deg) translateY(-8px) scale(1.03);
          box-shadow: 9px 9px 0 #1E293B;
          z-index: 2;
          outline: none;
        }
        .wall-tape {
          position: absolute;
          top: -12px;
          left: 50%;
          width: 78px;
          height: 22px;
          transform: translateX(-50%) rotate(-4deg);
          opacity: 0.85;
          border: 1.5px solid rgba(30, 41, 59, 0.35);
          border-radius: 2px;
        }
        .wall-photo {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border: 2px solid #1E293B;
          border-radius: 3px;
          background: #F1F5F9;
        }
        .wall-photo img, .wall-photo video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }
        .wall-play {
          position: absolute;
          right: 8px;
          bottom: 8px;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #F472B6;
          color: #1E293B;
          border: 2px solid #1E293B;
          border-radius: 9999px;
          box-shadow: 2px 2px 0 #1E293B;
        }
        .wall-caption {
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding-top: 10px;
          font-family: var(--font-outfit), system-ui, sans-serif;
        }
        .wall-index {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #8B5CF6;
        }
        .wall-title {
          font-size: 15px;
          font-weight: 900;
          line-height: 1.2;
          color: #1E293B;
        }
        .wall-category {
          align-self: flex-start;
          margin-top: 4px;
          font-size: 10px;
          font-weight: 800;
          padding: 2px 8px;
          border: 1.5px solid #1E293B;
          border-radius: 9999px;
          background: #FFFDF5;
          color: #1E293B;
        }
        @media (max-width: 900px) {
          .wall-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 420px) {
          .wall-title { font-size: 13px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wall-print { animation: none; transition: none; }
        }
      `}</style>

      <div className="wall-head">
        <h2>Pinned on the <em>studio wall</em></h2>
        <Link href="/work">
          See every project <ArrowRight size={14} strokeWidth={3} />
        </Link>
      </div>

      <div className="wall-grid">
        {items.map((item, idx) => (
          <WallPrint key={item.project.slug} item={item} index={idx} />
        ))}
      </div>
    </div>
  )
}
