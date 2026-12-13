'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import Image from 'next/image'
import { WorkProject } from '@/lib/db'
import { useUIStore } from '@/lib/store'
import { Sparkles, ArrowRight, Play, ExternalLink, X } from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

// ── Project Modal Detail View ──────────────────────────────────────────────────
function ProjectModal({ project, onClose }: { project: WorkProject; onClose: () => void }) {
  const [mounted, setMounted] = useState(false)
  const activeImage = useUIStore(state => state.activeImage)
  const setActiveImage = useUIStore(state => state.setActiveImage)
  const activeVideo = useUIStore(state => state.activeVideo)
  const setActiveVideo = useUIStore(state => state.setActiveVideo)

  useEffect(() => {
    setMounted(true)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!mounted) return null

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: 'rgba(26, 26, 26, 0.72)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        cursor: 'zoom-out',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="project-modal-grid"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5E0D8',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.22)',
          width: '100%',
          maxWidth: '1040px',
          maxHeight: '92vh',
          borderRadius: '20px',
          overflowY: 'auto',
          cursor: 'default',
        }}
      >
        {/* Left Side: Media Section */}
        <div className="project-modal-media" style={{ padding: 'clamp(16px, 4vw, 32px)', backgroundColor: '#F6F4EF' }}>
          {project.videos && project.videos.length > 0 ? (
            <div>
              <div
                className="mono-label"
                style={{
                  fontSize: '11px',
                  color: '#E85D3F',
                  marginBottom: '12px',
                  fontWeight: 500,
                }}
              >
                CGI & VFX Showcases (Select to play)
              </div>

              {/* Main Active Video Player */}
              <div
                style={{
                  width: '100%',
                  height: '320px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  backgroundColor: '#1A1A1A',
                  marginBottom: '16px',
                  border: '1px solid #E5E0D8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <video
                  key={activeVideo || project.videos[0]}
                  src={activeVideo || project.videos[0]}
                  controls
                  autoPlay={!!activeVideo}
                  muted
                  playsInline
                  style={{
                    width: '100%',
                    height: '100%',
                    maxHeight: '320px',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>

              {/* Video Selectors */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '8px' }}>
                {project.videos.map((vid, idx) => {
                  const isSelected = activeVideo === vid || (!activeVideo && idx === 0)
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveVideo(vid)}
                      className="mono-label"
                      style={{
                        padding: '10px 12px',
                        border: isSelected ? '1px solid #1A1A1A' : '1px solid #E5E0D8',
                        backgroundColor: isSelected ? '#1A1A1A' : '#FFFFFF',
                        cursor: 'pointer',
                        borderRadius: '999px',
                        color: isSelected ? '#FFFFFF' : '#1A1A1A',
                        fontSize: '11px',
                        fontWeight: 500,
                        textAlign: 'center',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      ▶ Clip {idx + 1}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : project.gallery && project.gallery.length > 0 ? (
            <div>
              <div
                className="mono-label"
                style={{
                  fontSize: '11px',
                  color: '#E85D3F',
                  marginBottom: '12px',
                  fontWeight: 500,
                }}
              >
                Image Gallery (Click to preview)
              </div>

              {/* Main Preview */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '320px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  backgroundColor: '#FFFFFF',
                  marginBottom: '16px',
                  border: '1px solid #E5E0D8',
                }}
              >
                <img
                  src={encodeURI(activeImage || project.gallery[0])}
                  alt={project.title}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement
                    target.onerror = null
                    target.src = '/cgi-vfx-thumbnail.jpeg'
                  }}
                />
              </div>

              {/* Thumbnails */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(64px, 1fr))', gap: '8px' }}>
                {project.gallery.map((img, idx) => {
                  const isSelected = activeImage === img || (!activeImage && idx === 0)
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      style={{
                        position: 'relative',
                        padding: 0,
                        border: isSelected ? '2px solid #E85D3F' : '1px solid #E5E0D8',
                        backgroundColor: '#FFFFFF',
                        cursor: 'pointer',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        aspectRatio: '1',
                      }}
                    >
                      <img
                        src={encodeURI(img)}
                        alt="thumbnail"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        onError={(e) => {
                          const target = e.currentTarget as HTMLImageElement
                          target.onerror = null
                          target.src = '/cgi-vfx-thumbnail.jpeg'
                        }}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '360px',
                borderRadius: '14px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E0D8',
              }}
            >
              <img
                src={encodeURI(project.image)}
                alt={project.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement
                  target.onerror = null
                  target.src = '/cgi-vfx-thumbnail.jpeg'
                }}
              />
            </div>
          )}
        </div>

        {/* Right Side: Information Panel */}
        <div style={{ padding: 'clamp(20px, 4vw, 36px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#FFFFFF' }}>
          <div>
            {/* Header tags */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '12px' }}>
              <span className="badge-pill">
                {project.category}
              </span>
              <button
                onClick={onClose}
                className="mono-label"
                style={{
                  backgroundColor: '#F6F4EF',
                  border: '1px solid #E5E0D8',
                  color: '#1A1A1A',
                  cursor: 'pointer',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'border-color 0.2s ease, background-color 0.2s ease',
                }}
              >
                <span>Close</span>
                <X size={13} strokeWidth={2} />
              </button>
            </div>

            <h3
              style={{
                fontFamily: "'IBM Plex Serif', Georgia, serif",
                fontSize: 'clamp(24px, 3vw, 30px)',
                fontWeight: 400,
                color: '#1A1A1A',
                lineHeight: 1.15,
                marginBottom: '12px',
                letterSpacing: '-0.02em',
              }}
            >
              {project.title}
            </h3>
            <p style={{ fontSize: '15px', color: '#57534E', lineHeight: 1.68, marginBottom: '24px', fontWeight: 400 }}>
              {project.desc}
            </p>

            {project.liveUrl && (
              <div style={{ marginBottom: '24px' }}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="candy-btn-primary"
                  style={{ padding: '10px 22px', fontSize: '13px' }}
                >
                  <span>Visit Live Site</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px', borderTop: '1px solid #E5E0D8', paddingTop: '20px' }}>
              <div>
                <div className="mono-label" style={{ fontSize: '11px', color: '#E85D3F', fontWeight: 500, marginBottom: '4px' }}>
                  About the Project
                </div>
                <div style={{ fontSize: '14.5px', color: '#57534E', lineHeight: 1.65, fontWeight: 400 }}>{project.about}</div>
              </div>
              <div>
                <div className="mono-label" style={{ fontSize: '11px', color: '#E85D3F', fontWeight: 500, marginBottom: '4px' }}>
                  The Challenge
                </div>
                <div style={{ fontSize: '14.5px', color: '#57534E', lineHeight: 1.65, fontWeight: 400 }}>{project.challenge}</div>
              </div>
              <div>
                <div className="mono-label" style={{ fontSize: '11px', color: '#E85D3F', fontWeight: 500, marginBottom: '4px' }}>
                  Our Solution
                </div>
                <div style={{ fontSize: '14.5px', color: '#57534E', lineHeight: 1.65, fontWeight: 400 }}>{project.solution}</div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #E5E0D8', paddingTop: '18px' }}>
            <div className="mono-label" style={{ fontSize: '11px', color: '#1A1A1A', fontWeight: 500, marginBottom: '10px' }}>
              Key Deliverables
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {project.results.map((res, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#1A1A1A',
                    backgroundColor: '#F6F4EF',
                    border: '1px solid #E5E0D8',
                    padding: '6px 14px',
                    borderRadius: '999px',
                  }}
                >
                  ✓ {res}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export function WorkSection({
  projects,
  featuredOnly = false,
  isFirstSection = false,
}: {
  projects: WorkProject[]
  featuredOnly?: boolean
  isFirstSection?: boolean
}) {
  const allProjects = projects
  const selectedCategory = useUIStore(state => state.workCategory)
  const setSelectedCategory = useUIStore(state => state.setWorkCategory)
  const activeProject = useUIStore(state => state.activeProject)
  const setActiveProject = useUIStore(state => state.setActiveProject)

  const categories = ['All', ...Array.from(new Set(allProjects.map(p => p.category)))]

  let displayedProjects = allProjects
  if (selectedCategory !== 'All') {
    displayedProjects = displayedProjects.filter(p => p.category === selectedCategory)
  }
  if (featuredOnly) {
    displayedProjects = displayedProjects.slice(0, 4)
  }

  return (
    <>
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}

      <section
        id="portfolio"
        className="section-shell"
        style={{
          backgroundColor: '#F6F4EF',
          paddingTop: isFirstSection ? '72px' : undefined,
          borderBottom: '1px solid #E5E0D8',
        }}
      >
        <div className="container-tech">
          {/* Header */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              marginBottom: '48px',
              gap: '14px',
            }}
          >
            <span className="badge-pill">
              {featuredOnly ? 'Featured Portfolio' : 'Complete Showcase'}
            </span>
            <h2
              style={{
                fontFamily: "'IBM Plex Serif', Georgia, serif",
                fontSize: 'clamp(36px, 5vw, 56px)',
                fontWeight: 400,
                color: '#1A1A1A',
                letterSpacing: '-0.025em',
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              Selected <span style={{ color: '#E85D3F' }}>Work</span>
            </h2>
            <div className="mono-label" style={{ fontSize: '11px', fontWeight: 500, color: '#57534E' }}>
              {displayedProjects.length} Projects Shown
            </div>
          </div>

          {/* Category Filter Chips */}
          {!featuredOnly && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '10px',
                marginBottom: '48px',
                overflowX: 'auto',
                paddingBottom: '6px',
                scrollbarWidth: 'none',
                flexWrap: 'wrap',
              }}
            >
              {categories.map(category => {
                const isSelected = selectedCategory === category
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className="mono-label"
                    style={{
                      backgroundColor: isSelected ? '#1A1A1A' : '#FFFFFF',
                      border: isSelected ? '1px solid #1A1A1A' : '1px solid #E5E0D8',
                      color: isSelected ? '#FFFFFF' : '#57534E',
                      padding: '8px 18px',
                      borderRadius: '999px',
                      fontSize: '11px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          )}

          {/* Project Showcase Grid */}
          <div className="work-projects-grid">
            {displayedProjects.length > 0 ? (
              displayedProjects.map((project, idx) => (
                <ScrollReveal key={project.slug} delay={Math.min(idx * 75, 300)} style={{ height: '100%' }}>
                  <div
                    className="sticker-card group"
                    onClick={() => setActiveProject(project)}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '24px',
                      padding: '24px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      height: '100%',
                    }}
                  >
                    <div>
                      {/* Top Status & Category Row */}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '16px',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span
                          className="mono-label"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '11px',
                            fontWeight: 500,
                            color: '#1A1A1A',
                            backgroundColor: '#F6F4EF',
                            border: '1px solid #E5E0D8',
                            padding: '5px 12px',
                            borderRadius: '999px',
                          }}
                        >
                          <span
                            className="animate-pulse"
                            style={{
                              width: '7px',
                              height: '7px',
                              borderRadius: '999px',
                              backgroundColor: '#10B981',
                              display: 'inline-block',
                            }}
                          />
                          LIVE · {project.category}
                        </span>

                        <div className="mono-label" style={{ fontSize: '11px', color: '#78716C' }}>
                          {project.tags.slice(0, 2).join(' · ')}
                        </div>
                      </div>

                      {/* Image Frame */}
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: 'clamp(190px, 28vw, 250px)',
                          borderRadius: '14px',
                          overflow: 'hidden',
                          marginBottom: '20px',
                          backgroundColor: '#F6F4EF',
                          border: '1px solid #E5E0D8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <img
                          src={encodeURI(project.image)}
                          alt={project.title}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            objectPosition: 'center',
                            display: 'block',
                            transition: 'transform 0.3s ease-out',
                          }}
                          className="group-hover:scale-[1.03]"
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement
                            target.onerror = null
                            target.src = '/cgi-vfx-thumbnail.jpeg'
                          }}
                        />
                      </div>

                      {/* Title */}
                      <h3
                        style={{
                          fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                          fontSize: '22px',
                          fontWeight: 600,
                          color: '#1A1A1A',
                          lineHeight: 1.25,
                          marginBottom: '10px',
                        }}
                      >
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p
                        style={{
                          fontSize: '15.5px',
                          color: '#57534E',
                          lineHeight: 1.68,
                          marginBottom: '20px',
                          maxWidth: '60ch',
                        }}
                      >
                        {project.desc}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '16px',
                        borderTop: '1px solid #E5E0D8',
                      }}
                    >
                      <span className="mono-label" style={{ fontSize: '11px', fontWeight: 500, color: '#E85D3F' }}>
                        Case Study
                      </span>
                      <button
                        onClick={e => {
                          e.stopPropagation()
                          setActiveProject(project)
                        }}
                        className="candy-btn-secondary"
                        style={{
                          padding: '10px 18px',
                          fontSize: '13px',
                        }}
                      >
                        <span>View Project</span>
                        <ExternalLink size={13} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              ))
            ) : (
              <div
                style={{
                  padding: '60px',
                  textAlign: 'center',
                  color: '#52525B',
                  gridColumn: '1 / -1',
                  fontSize: '16px',
                  fontFamily: "'Space Grotesk'",
                  fontWeight: 600,
                }}
              >
                No projects found in this category.
              </div>
            )}
          </div>

          {featuredOnly && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '56px' }}>
              <Link href="/work" className="candy-btn-pink">
                <span>View All Projects</span>
                <ArrowRight size={15} strokeWidth={2.2} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
