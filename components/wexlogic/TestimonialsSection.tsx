'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { Sparkles } from 'lucide-react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

type Testimonial = {
  text: string
  author: string
  role: string
  service: string
  serviceColor: string
  photo: string
  /** Placeholder copy, not a real client. Shows a "Sample" label on the card. */
  sample: boolean
}

// TODO: every entry below is a made-up placeholder. Replace each one with a real
// client's words and photo (with their permission) and set `sample: false`.
// The photos are stock models under the free Unsplash License, not clients:
//   kavya: https://unsplash.com/photos/woman-in-red-patterned-sweater-MHg6J6m_eqI
//   arjun: https://unsplash.com/photos/a-smiling-man-wearing-glasses-and-a-suit-jacket-zXR0fNWHDDQ
//   harpreet: https://unsplash.com/photos/a-man-with-a-green-turban-standing-in-a-room-7rA8CUR31K8
//   meera: https://unsplash.com/photos/a-smiling-woman-in-a-red-outfit-stands-outdoors-oMfyxkpV0vY
//   rohan: https://unsplash.com/photos/man-smiling-on-a-beach-at-sunset-q-g29Tl4ojs
//   lakshmi: https://unsplash.com/photos/a-smiling-woman-wearing-a-red-and-purple-sari-jhHMjWC9JkI
const testimonials: Testimonial[] = [
  {
    text: 'Our Navratri campaign finally looked like us. The reels had the colour and energy of the real event, and the team stayed in touch at every step.',
    author: 'Kavya Rathore',
    role: 'Founder, Rangtaal Events',
    service: 'Event Campaign',
    serviceColor: '#7C3AED',
    photo: '/testimonials/kavya.webp',
    sample: true,
  },
  {
    text: 'We wanted a website our customers could use easily on their phones. WexLogic kept it simple and fast, and explained everything in plain language.',
    author: 'Arjun Mehta',
    role: 'Owner, Mehta Home Decor',
    service: 'Website',
    serviceColor: '#BE185D',
    photo: '/testimonials/arjun.webp',
    sample: true,
  },
  {
    text: 'Follow-ups used to live in notebooks and WhatsApp chats. Now the whole sales team works from one CRM and everyone knows whom to call next.',
    author: 'Harpreet Singh',
    role: 'Director, Punjab Agro Tools',
    service: 'CRM System',
    serviceColor: '#B45309',
    photo: '/testimonials/harpreet.webp',
    sample: true,
  },
  {
    text: 'The new logo and packaging feel modern but still carry our Jaipur roots. Even our oldest customers liked the change.',
    author: 'Meera Agarwal',
    role: 'Co-founder, Gulabi Block Prints',
    service: 'Branding',
    serviceColor: '#047857',
    photo: '/testimonials/meera.webp',
    sample: true,
  },
  {
    text: 'They turned one shoot day at our café into weeks of posts and reels. Planning content is no longer a last-minute job for us.',
    author: 'Rohan Deshmukh',
    role: 'Owner, Kulhad Katta Café',
    service: 'Social Media',
    serviceColor: '#7C3AED',
    photo: '/testimonials/rohan.webp',
    sample: true,
  },
  {
    text: 'Our CGI ad made people stop and ask how it was filmed. The team took our rough idea and gave it a proper story.',
    author: 'Lakshmi Iyer',
    role: 'Marketing Head, Suvarna Silks',
    service: 'CGI & VFX Ad',
    serviceColor: '#BE185D',
    photo: '/testimonials/lakshmi.webp',
    sample: true,
  },
]

export function TestimonialsSection() {
  const hasSamples = testimonials.some((t) => t.sample)

  return (
    <section
      id="testimonies"
      style={{
        backgroundColor: '#FFFDF5',
        padding: '56px 16px',
        borderBottom: '2px solid #1E293B',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1560px',
          margin: '0 auto',
          padding: '0 6px',
          boxSizing: 'border-box',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '56px',
            gap: '12px',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge-pill badge-yellow">
              <Sparkles size={13} className="text-[#1E293B]" />
              CLIENT STORIES
            </span>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-outfit), system-ui, sans-serif",
              fontSize: 'clamp(36px, 5.5vw, 60px)',
              fontWeight: 900,
              color: '#1E293B',
              letterSpacing: '-1px',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Client{' '}
            <span
              style={{
                backgroundColor: '#34D399',
                color: '#1E293B',
                padding: '2px 14px',
                borderRadius: '14px',
                border: '2px solid #1E293B',
                boxShadow: '3px 3px 0px #1E293B',
                display: 'inline-block',
              }}
            >
              Testimonies
            </span>
          </h2>
          <div
            style={{
              fontFamily: "var(--font-outfit), system-ui, sans-serif",
              fontSize: '13px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: '#64748B',
              fontWeight: 700,
            }}
          >
            {hasSamples ? 'Sample stories · Real client reviews coming soon' : 'In our clients’ own words'}
          </div>
        </div>

        {/* Swiper Slider */}
        <div style={{ position: 'relative', width: '100%' }} className="testimonials-swiper-container">
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .testimonials-swiper-container .swiper-pagination-bullet {
              background: #CBD5E1 !important;
              border: 1.5px solid #1E293B !important;
              opacity: 1 !important;
              width: 10px;
              height: 10px;
              transition: all 0.3s ease;
            }
            .testimonials-swiper-container .swiper-pagination-bullet-active {
              background: #8B5CF6 !important;
              width: 28px;
              border-radius: 99px;
            }
          `,
            }}
          />
          <Swiper
            modules={[A11y, Autoplay, Pagination]}
            loop
            speed={700}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            onInit={(swiper) => {
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) swiper.autoplay.stop()
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 16 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
            }}
            style={{ paddingBottom: '60px', paddingRight: '8px' }}
          >
            {testimonials.map((item, i) => (
              <SwiperSlide key={i} style={{ height: 'auto' }}>
                <div
                  className="sticker-card"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #1E293B',
                    borderRadius: '24px',
                    padding: '36px 28px',
                    position: 'relative',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '330px',
                    boxShadow: '6px 6px 0px #1E293B',
                  }}
                >
                  <div>
                    {/* Sample label and quote mark */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '20px',
                      }}
                    >
                      {item.sample ? (
                        <span
                          style={{
                            backgroundColor: '#FEF08A',
                            border: '1.5px solid #1E293B',
                            padding: '4px 12px',
                            borderRadius: '9999px',
                            boxShadow: '2px 2px 0px #1E293B',
                            fontSize: '12px',
                            fontWeight: 800,
                            color: '#1E293B',
                          }}
                        >
                          Sample
                        </span>
                      ) : (
                        <span />
                      )}
                      <div
                        style={{
                          fontSize: '44px',
                          color: '#8B5CF6',
                          lineHeight: 0.8,
                          fontFamily: 'serif',
                          fontWeight: 'bold',
                        }}
                      >
                        “
                      </div>
                    </div>

                    <p
                      style={{
                        fontSize: '15px',
                        fontWeight: 500,
                        color: '#334155',
                        marginBottom: '24px',
                        lineHeight: 1.65,
                      }}
                    >
                      {item.text}
                    </p>
                  </div>

                  {/* Footer details with avatar and service */}
                  <div
                    style={{
                      borderTop: '2px solid #F1F5F9',
                      paddingTop: '18px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginTop: 'auto',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          position: 'relative',
                          width: '56px',
                          height: '56px',
                          flexShrink: 0,
                          borderRadius: '50%',
                          overflow: 'hidden',
                          border: '2px solid #1E293B',
                          boxShadow: '2px 2px 0px #1E293B',
                        }}
                      >
                        <Image src={item.photo} alt="" fill sizes="56px" style={{ objectFit: 'cover' }} />
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-outfit), system-ui, sans-serif",
                            fontSize: '14px',
                            fontWeight: 800,
                            color: '#1E293B',
                          }}
                        >
                          {item.author}
                        </div>
                        <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>
                          {item.role}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        border: '1.5px solid #1E293B',
                        boxShadow: '2px 2px 0px #1E293B',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          color: item.serviceColor,
                          whiteSpace: 'nowrap',
                          fontFamily: "var(--font-outfit), system-ui, sans-serif",
                        }}
                      >
                        {item.service}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Philosophy Quote Banner */}
        <div
          className="sticker-card"
          style={{
            marginTop: '32px',
            padding: '50px 36px',
            textAlign: 'center',
            backgroundColor: '#FEF08A',
            border: '3px solid #1E293B',
            boxShadow: '8px 8px 0px 0px #1E293B',
            borderRadius: '28px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >

          <div
            style={{
              fontFamily: "var(--font-outfit), system-ui, sans-serif",
              fontSize: 'clamp(26px, 4vw, 44px)',
              color: '#1E293B',
              fontWeight: 900,
              letterSpacing: '-0.5px',
              lineHeight: 1.25,
            }}
          >
            “Design is not just what it looks like.{' '}
            <span
              style={{
                backgroundColor: '#8B5CF6',
                color: '#FFFFFF',
                padding: '2px 14px',
                borderRadius: '12px',
                border: '2px solid #1E293B',
                boxShadow: '3px 3px 0px #1E293B',
                display: 'inline-block',
                transform: 'rotate(-1deg)',
              }}
            >
              Design is how it works.
            </span>
            ”
          </div>
        </div>
      </div>
    </section>
  )
}
