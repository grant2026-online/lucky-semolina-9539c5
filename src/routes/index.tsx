import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: CleaningServiceHome,
})

// ─── Encode helper for Netlify Forms ─────────────────────────────────────────
function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

// ─── Icons (inline SVG) ───────────────────────────────────────────────────────
function PhoneIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.88 5.38a2 2 0 0 0 1.27 1.27L20.53 11.5l-5.38 1.88a2 2 0 0 0-1.27 1.27L12 20.47l-1.88-5.82a2 2 0 0 0-1.27-1.27L3.47 11.5l5.38-1.85a2 2 0 0 0 1.27-1.27L12 3z"/>
      <path d="M5 3v4M19 17v4M3 5h4M17 19h4"/>
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  )
}

function TagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  )
}

// ─── Before/After Image Component ────────────────────────────────────────────
function BeforeAfterCard({
  title,
  beforeGradient,
  afterGradient,
  beforeLabel,
  afterLabel,
  beforItems,
  afterItems,
}: {
  title: string
  beforeGradient: string
  afterGradient: string
  beforeLabel: string
  afterLabel: string
  beforItems: string[]
  afterItems: string[]
}) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pos = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 5), 95)
    setSliderPos(pos)
  }

  const handleMouseDown = () => { dragging.current = true }
  const handleMouseMove = (e: React.MouseEvent) => { if (dragging.current) handleMove(e.clientX) }
  const handleMouseUp = () => { dragging.current = false }
  const handleTouchMove = (e: React.TouchEvent) => { handleMove(e.touches[0].clientX) }

  return (
    <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>
      <div style={{ padding: '20px 24px 0', background: 'white' }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{title}</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Drag the slider to compare</p>
      </div>

      <div
        ref={containerRef}
        style={{ position: 'relative', height: 260, cursor: 'ew-resize', userSelect: 'none', margin: '16px 0 0' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        {/* Before panel */}
        <div style={{ position: 'absolute', inset: 0, background: beforeGradient, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <div style={{ textAlign: 'center', padding: '0 20px' }}>
            {beforItems.map((item, i) => (
              <div key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.85)', marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>• {item}</div>
            ))}
          </div>
          <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.5)', color: 'white', padding: '4px 12px', borderRadius: 100, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{beforeLabel}</div>
        </div>

        {/* After panel (clipped) */}
        <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPos}% 0 0)`, background: afterGradient, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <div style={{ textAlign: 'center', padding: '0 20px' }}>
            {afterItems.map((item, i) => (
              <div key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>• {item}</div>
            ))}
          </div>
          <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(200, 169, 110, 0.95)', color: '#0B1D35', padding: '4px 12px', borderRadius: 100, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{afterLabel}</div>
        </div>

        {/* Divider */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sliderPos}%`, width: 2, background: 'white', transform: 'translateX(-50%)', zIndex: 10 }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 42, height: 42, borderRadius: '50%', background: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 11 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B1D35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/><polyline points="9 18 3 12 9 6" style={{transform: 'translateX(12px)'}}/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Booking Form ─────────────────────────────────────────────────────────────
function BookingForm() {
  const [fields, setFields] = useState({
    name: '', phone: '', email: '', service: '', address: '', date: '', notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/booking-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'booking', ...fields }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(200,169,110,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '2px solid var(--gold)' }}>
          <CheckIcon size={32} />
        </div>
        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Booking Request Sent!</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: 420, margin: '0 auto', lineHeight: 1.7 }}>
          Thank you! We'll reach out within a few hours to confirm your appointment. For immediate scheduling, call or text <a href="tel:4058031234" style={{ color: 'var(--gold)', fontWeight: 600, textDecoration: 'none' }}>405-803-1234</a>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="booking" />
      <input type="hidden" name="bot-field" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Full Name *</label>
          <input
            type="text" name="name" value={fields.name} onChange={handleChange} required
            placeholder="Your name" className="form-input"
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Phone Number *</label>
          <input
            type="tel" name="phone" value={fields.phone} onChange={handleChange} required
            placeholder="(405) 000-0000" className="form-input"
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Email Address</label>
          <input
            type="email" name="email" value={fields.email} onChange={handleChange}
            placeholder="you@email.com" className="form-input"
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Service Type *</label>
          <select name="service" value={fields.service} onChange={handleChange} required className="form-input" style={{ appearance: 'none', cursor: 'pointer' }}>
            <option value="">Select a service...</option>
            <option value="house">House Cleaning</option>
            <option value="apartment">Apartment Cleaning</option>
            <option value="airbnb">Airbnb / Short-Term Rental</option>
            <option value="retail">Retail / Commercial</option>
            <option value="deep">Deep Clean</option>
            <option value="movein">Move-In / Move-Out</option>
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Service Address *</label>
          <input
            type="text" name="address" value={fields.address} onChange={handleChange} required
            placeholder="Street address, City, OK" className="form-input"
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Preferred Date</label>
          <input
            type="date" name="date" value={fields.date} onChange={handleChange}
            className="form-input"
          />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6, color: 'var(--navy)', letterSpacing: '0.02em' }}>Additional Notes</label>
          <textarea
            name="notes" value={fields.notes} onChange={handleChange}
            placeholder="Any special instructions, number of rooms, pets, etc."
            rows={3} className="form-input" style={{ resize: 'vertical' }}
          />
        </div>
      </div>

      <div style={{ background: 'rgba(200,169,110,0.08)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, border: '1px solid rgba(200,169,110,0.2)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <span style={{ color: 'var(--gold)', marginTop: 1 }}><TagIcon /></span>
        <p style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--navy)' }}>First-time client?</strong> Mention this booking and receive <strong style={{ color: '#1a6b3c' }}>$20 off</strong> your first cleaning. Minimum 2–3 hours per booking.
        </p>
      </div>

      <button
        type="submit" disabled={loading}
        className="btn-gold"
        style={{ width: '100%', padding: '16px 32px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, fontSize: '0.95rem' }}
      >
        {loading ? 'Sending...' : 'Request My Booking →'}
      </button>
    </form>
  )
}

// ─── Main Page Component ──────────────────────────────────────────────────────
export default function CleaningServiceHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const services = [
    {
      title: 'Residential Homes',
      icon: '🏠',
      desc: 'Full top-to-bottom home cleaning. Kitchens, bathrooms, bedrooms, living areas, and more — handled with care.',
      price: 130,
      unit: 'starting at',
      features: ['Kitchen & appliance wipe-down', 'Bathroom sanitizing', 'Dusting & vacuuming', 'Mopping all floors', 'Trash removal'],
      popular: false,
    },
    {
      title: 'Apartments & Condos',
      icon: '🏢',
      desc: 'Compact spaces deserve spotless finishes. Efficient, thorough cleaning for apartment living.',
      price: 90,
      unit: 'starting at',
      features: ['Full bathroom scrub', 'Kitchen deep clean', 'Floors & surfaces', 'All rooms dusted', 'Move-in/out ready'],
      popular: false,
    },
    {
      title: 'Airbnb & Short-Term Rentals',
      icon: '🛎',
      desc: 'Turnaround cleans between guests. Fresh linens, restocked supplies, spotless results — every time.',
      price: 110,
      unit: 'starting at',
      features: ['Linen change-over', 'Guest-ready staging', 'Bathroom & kitchen reset', 'Restock amenities', 'Quick turnaround'],
      popular: true,
    },
    {
      title: 'Retail & Commercial',
      icon: '🏪',
      desc: 'Professional cleaning for storefronts, offices, and small commercial spaces. Leave a great impression.',
      price: 160,
      unit: 'starting at',
      features: ['Sales floor cleaning', 'Restroom sanitizing', 'Window sill dusting', 'Break room cleaning', 'Trash & recycling'],
      popular: false,
    },
    {
      title: 'Move-In / Move-Out',
      icon: '📦',
      desc: 'Starting fresh or closing a chapter? Leave every space immaculate for the next occupant.',
      price: 150,
      unit: 'starting at',
      features: ['Inside cabinet wipe-down', 'Appliance deep clean', 'Baseboards & vents', 'Window sills', 'Full scrub-down'],
      popular: false,
    },
    {
      title: 'Deep Clean',
      icon: '✨',
      desc: 'A thorough, intensive clean for spaces that need extra attention. Perfect for seasonal resets.',
      price: 175,
      unit: 'starting at',
      features: ['Behind appliances', 'Grout scrubbing', 'Light fixtures', 'Wall spot cleaning', 'Full disinfecting'],
      popular: false,
    },
  ]

  const reviews = [
    {
      name: 'Tasha M.',
      location: 'Yukon, OK',
      rating: 5,
      text: 'I came home to an absolutely spotless house. She got into every corner I forgot existed. My kitchen has never looked this clean — ever. Will 100% be a repeat customer.',
      date: 'March 2025',
    },
    {
      name: 'Derek L.',
      location: 'Oklahoma City, OK',
      rating: 5,
      text: 'I use this service for my Airbnb and it has changed my ratings. Guests keep commenting on how clean the space is. Professional, on time, and every inch is covered.',
      date: 'January 2025',
    },
    {
      name: 'Renee & Carl P.',
      location: 'Mustang, OK',
      rating: 5,
      text: 'We had a move-out clean done and our landlord was impressed. Got our full deposit back. Booking was easy and the price was fair. Highly recommend.',
      date: 'April 2025',
    },
    {
      name: 'Brittany S.',
      location: 'Edmond, OK',
      rating: 5,
      text: 'First time booking and I got the $20 off discount — great deal. The house smelled incredible and everything was organized neatly. Will definitely book again.',
      date: 'February 2025',
    },
    {
      name: 'Marcus T.',
      location: 'Bethany, OK',
      rating: 5,
      text: "Our small retail shop gets cleaned bi-weekly now. It's consistent, professional, and the price point is fair for the quality. Customers have noticed too.",
      date: 'March 2025',
    },
    {
      name: 'Alicia W.',
      location: 'Moore, OK',
      rating: 5,
      text: "She came in with all her own supplies and handled everything. I didn't need to lift a finger. Three bedrooms, two baths — pristine in under 3 hours.",
      date: 'April 2025',
    },
  ]

  const beforeAfterData = [
    {
      title: 'Kitchen Transformation',
      beforeGradient: 'linear-gradient(135deg, #4a3728 0%, #6b4e37 30%, #3d2b1f 60%, #5c3d2e 100%)',
      afterGradient: 'linear-gradient(135deg, #e8f4f8 0%, #f0f9ff 30%, #daeef6 60%, #e5f5fa 100%)',
      beforeLabel: 'Before',
      afterLabel: 'After Pristine Touch',
      beforItems: ['Grease buildup on surfaces', 'Stained stovetop', 'Sticky cabinet handles', 'Cluttered countertops'],
      afterItems: ['Gleaming countertops', 'Sparkling stovetop & range', 'Disinfected surfaces', 'Everything in its place'],
    },
    {
      title: 'Bathroom Refresh',
      beforeGradient: 'linear-gradient(135deg, #3d3428 0%, #5a4a35 30%, #2e2a1f 60%, #4a3d2b 100%)',
      afterGradient: 'linear-gradient(135deg, #f0faf8 0%, #e8f8f4 30%, #d4f0e8 60%, #eaf6f2 100%)',
      beforeLabel: 'Before',
      afterLabel: 'After Pristine Touch',
      beforItems: ['Soap scum on shower tiles', 'Grimy grout lines', 'Dusty surfaces', 'Streaky mirror'],
      afterItems: ['Tile & grout scrubbed clean', 'Disinfected toilet & sink', 'Crystal-clear mirror', 'Fresh, sanitized space'],
    },
    {
      title: 'Living Room Reset',
      beforeGradient: 'linear-gradient(135deg, #3c3c4a 0%, #4e4e60 30%, #2e2e3a 60%, #404050 100%)',
      afterGradient: 'linear-gradient(135deg, #faf8f4 0%, #f5f0e8 30%, #ede8de 60%, #f8f4ee 100%)',
      beforeLabel: 'Before',
      afterLabel: 'After Pristine Touch',
      beforItems: ['Dust on furniture & shelves', 'Pet hair on upholstery', 'Dirty baseboards', 'Unvacuumed carpets'],
      afterItems: ['Dusted & polished furniture', 'Vacuumed & spot-cleaned', 'Wiped baseboards', 'Fresh, clean atmosphere'],
    },
    {
      title: 'Airbnb Turnover',
      beforeGradient: 'linear-gradient(135deg, #2e3a4a 0%, #3d4e60 30%, #22303f 60%, #354456 100%)',
      afterGradient: 'linear-gradient(135deg, #f8f4f0 0%, #fef9f4 30%, #fff5ed 60%, #fdf8f2 100%)',
      beforeLabel: 'Post-Guest',
      afterLabel: 'Guest-Ready',
      beforItems: ['Used linens & towels', 'Dishes left out', 'Bathroom needs reset', 'General mess throughout'],
      afterItems: ['Fresh linens arranged', 'Fully sanitized kitchen', 'Bathroom hotel-fresh', 'Staged & guest-ready'],
    },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>

      {/* ── STICKY HEADER ─────────────────────────────────────────────────── */}
      <header className="sticky-header">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SparkleIcon />
            </div>
            <div>
              <div style={{ color: 'white', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.1 }}>Pristine Touch</div>
              <div style={{ color: 'var(--gold)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>Cleaning Services</div>
            </div>
          </div>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="mobile-hidden">
            {['Services', 'Pricing', 'Before & After', 'Reviews', 'Book Now'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                style={{
                  color: item === 'Book Now' ? 'var(--navy)' : 'rgba(255,255,255,0.75)',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  fontWeight: item === 'Book Now' ? 700 : 500,
                  padding: item === 'Book Now' ? '8px 18px' : '8px 12px',
                  borderRadius: item === 'Book Now' ? 8 : 0,
                  background: item === 'Book Now' ? 'var(--gold)' : 'transparent',
                  letterSpacing: '0.02em',
                  transition: 'all 0.2s ease',
                }}
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="tel:4058031234"
            style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold)', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem' }}
          >
            <PhoneIcon size={18} />
            <span className="mobile-hidden">405-803-1234</span>
          </a>
        </div>
      </header>

      {/* ── HERO SECTION ──────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', background: 'var(--navy)', overflow: 'hidden', paddingBottom: 80 }}>
        {/* Background pattern */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div style={{ position: 'absolute', top: -200, right: -200, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,169,110,0.15) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,169,110,0.08) 0%, transparent 70%)' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px 40px', position: 'relative', zIndex: 2 }}>
          {/* Promo banner */}
          <div className="animate-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(200,169,110,0.15)', border: '1px solid rgba(200,169,110,0.4)', borderRadius: 100, padding: '8px 20px', marginBottom: 32 }}>
            <TagIcon />
            <span style={{ color: 'var(--gold-light)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em' }}>NEW CLIENT SPECIAL — $20 OFF YOUR FIRST CLEANING</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <div>
              <h1 className="animate-fade-up-delay-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.8rem, 5vw, 4.5rem)', fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 20 }}>
                Your Home,<br />
                <span style={{ color: 'var(--gold)' }}>Spotlessly</span><br />
                Clean.
              </h1>
              <p className="animate-fade-up-delay-2" style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: 32, maxWidth: 480 }}>
                Professional residential and commercial cleaning across <strong style={{ color: 'rgba(255,255,255,0.95)' }}>Oklahoma County</strong> and <strong style={{ color: 'rgba(255,255,255,0.95)' }}>Canadian County</strong>. We bring every supply — you just enjoy the results.
              </p>

              <div className="animate-fade-up-delay-3" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 40 }}>
                <a href="#book-now" className="btn-gold" style={{ padding: '16px 32px', borderRadius: 12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  Book a Cleaning →
                </a>
                <a href="tel:4058031234" style={{ padding: '16px 28px', borderRadius: 12, background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'all 0.2s ease' }}>
                  <PhoneIcon size={16} />
                  Call or Text: 405-803-1234
                </a>
              </div>

              {/* Trust badges */}
              <div className="animate-fade-up-delay-4" style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                {[
                  { icon: <BagIcon />, text: 'All Supplies Included' },
                  { icon: <ClockIcon />, text: '2–3 Hr Minimum' },
                  { icon: <ShieldIcon />, text: 'Fully Insured' },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', fontWeight: 500 }}>
                    <span style={{ color: 'var(--gold)' }}>{icon}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="animate-fade-up-delay-3 mobile-hidden" style={{ position: 'relative' }}>
              <div style={{ background: 'linear-gradient(135deg, rgba(200,169,110,0.12) 0%, rgba(255,255,255,0.05) 100%)', borderRadius: 24, padding: 32, border: '1px solid rgba(200,169,110,0.2)', backdropFilter: 'blur(10px)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {[
                    { label: 'Houses', icon: '🏠', color: '#1e3a5f' },
                    { label: 'Apartments', icon: '🏢', color: '#1a3350' },
                    { label: 'Airbnb', icon: '🛎', color: '#1e3a5f' },
                    { label: 'Retail', icon: '🏪', color: '#1a3350' },
                    { label: 'Move-In/Out', icon: '📦', color: '#1e3a5f' },
                    { label: 'Deep Clean', icon: '✨', color: '#1a3350' },
                  ].map(({ label, icon, color }) => (
                    <div key={label} style={{ background: color, borderRadius: 14, padding: '20px 16px', textAlign: 'center', border: '1px solid rgba(200,169,110,0.15)', transition: 'transform 0.2s ease' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>{icon}</div>
                      <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.02em' }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 20, textAlign: 'center', padding: '14px 20px', background: 'rgba(200,169,110,0.15)', borderRadius: 12, border: '1px solid rgba(200,169,110,0.25)' }}>
                  <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em' }}>NEW CLIENTS SAVE $20</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="var(--cream)" preserveAspectRatio="none" style={{ width: '100%', height: 60 }}>
            <path d="M0 60L1440 60L1440 20C1200 60 900 0 720 20C540 40 240 0 0 20Z" />
          </svg>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
      <section id="services" style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Why Choose Us</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>
              Professional Cleaning You Can Count On
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto', lineHeight: 1.8, fontSize: '1.02rem' }}>
              No contracts. No surprises. Just a clean home and a great experience every single time.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              {
                icon: <BagIcon />,
                title: 'We Bring Everything',
                desc: 'No need to stock up on supplies. We arrive fully equipped with professional-grade products and equipment — all included.',
              },
              {
                icon: <TagIcon />,
                title: '$20 Off First Cleaning',
                desc: 'New clients receive $20 off their first booking. Mention it when you call or book online and we\'ll apply the discount.',
              },
              {
                icon: <ClockIcon />,
                title: '2–3 Hour Minimum',
                desc: 'Every booking is a minimum of 2 to 3 hours, ensuring we have enough time to do the job right — thoroughly.',
              },
              {
                icon: <MapPinIcon />,
                title: 'We Travel to You',
                desc: 'Serving all of Oklahoma County and Canadian County. Yukon, Edmond, Mustang, OKC, and everywhere in between.',
              },
              {
                icon: <ShieldIcon />,
                title: 'Trusted & Reliable',
                desc: 'We show up on time, every time. Our clients trust us with their homes because we respect their space like our own.',
              },
              {
                icon: <SparkleIcon />,
                title: 'Referral Rewards',
                desc: 'Love the results? Send a friend! Ask about our referral program and earn rewards for sharing the sparkle.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ background: 'white', borderRadius: 16, padding: '28px 24px', boxShadow: '0 2px 20px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)', transition: 'transform 0.25s ease, box-shadow 0.25s ease' }} className="service-card">
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(200,169,110,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: 'var(--gold)' }}>
                  {icon}
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION ───────────────────────────────────────────────── */}
      <section id="pricing" style={{ padding: '80px 24px', background: 'var(--navy)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-badge section-badge-navy" style={{ marginBottom: 16, display: 'inline-block' }}>Transparent Pricing</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'white', marginBottom: 16 }}>
              Simple, Honest Rates
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto', lineHeight: 1.8 }}>
              All prices reflect a 2–3 hour minimum per booking. Final pricing varies based on home size and condition. Call for a custom quote.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {services.map((service) => (
              <div key={service.title} style={{ position: 'relative', background: service.popular ? 'rgba(200,169,110,0.12)' : 'rgba(255,255,255,0.05)', borderRadius: 20, padding: 28, border: service.popular ? '2px solid rgba(200,169,110,0.5)' : '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', transition: 'transform 0.3s ease' }} className="service-card">
                {service.popular && (
                  <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--gold)', color: 'var(--navy)', padding: '4px 16px', borderRadius: 100, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    Most Popular
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>{service.icon}</div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', fontWeight: 700, color: 'white' }}>{service.title}</h3>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{service.unit}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>
                      <sup style={{ fontSize: '1.1rem', verticalAlign: 'super' }}>$</sup>{service.price}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 20 }}>{service.desc}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {service.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)' }}>
                      <span style={{ color: 'var(--gold)', flexShrink: 0 }}><CheckIcon size={14} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#book-now" style={{ display: 'block', marginTop: 24, textAlign: 'center', padding: '12px', borderRadius: 10, background: service.popular ? 'var(--gold)' : 'rgba(255,255,255,0.08)', color: service.popular ? 'var(--navy)' : 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'all 0.2s ease', border: service.popular ? 'none' : '1px solid rgba(255,255,255,0.15)' }}>
                  Book This Service
                </a>
              </div>
            ))}
          </div>

          {/* Discount callout */}
          <div style={{ marginTop: 40, textAlign: 'center', background: 'rgba(200,169,110,0.1)', borderRadius: 16, padding: '24px 32px', border: '1px solid rgba(200,169,110,0.25)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: 'var(--gold)' }}><TagIcon /></span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>First-Time Client? Save $20!</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem' }}>Just mention it when you book. Applies to any service.</div>
              </div>
            </div>
            <a href="#book-now" className="btn-gold" style={{ padding: '12px 28px', borderRadius: 10, textDecoration: 'none' }}>
              Claim My Discount
            </a>
          </div>
        </div>
      </section>

      {/* ── BEFORE & AFTER ────────────────────────────────────────────────── */}
      <section id="before-&-after" style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Real Results</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>
              See the Difference
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 500, margin: '0 auto', lineHeight: 1.8 }}>
              Drag the slider on each card to see the before-and-after transformation from a Pristine Touch cleaning.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', gap: 24 }}>
            {beforeAfterData.map((item) => (
              <BeforeAfterCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PAYMENT METHODS ───────────────────────────────────────────────── */}
      <section style={{ padding: '64px 24px', background: 'white', borderTop: '1px solid rgba(0,0,0,0.06)', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span className="section-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Easy Payment</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>
            We Accept Multiple Payment Methods
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 40, fontSize: '0.97rem', lineHeight: 1.7 }}>
            Pay however is most convenient. No cash required.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
            {[
              {
                name: 'Square',
                color: '#0A0A0A',
                svg: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="5" fill="#00B5E2"/>
                    <rect x="6" y="6" width="12" height="12" rx="2" fill="white"/>
                    <rect x="9" y="9" width="6" height="6" rx="1" fill="#00B5E2"/>
                  </svg>
                ),
              },
              {
                name: 'Cash App',
                color: '#00D632',
                svg: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="6" fill="#00D632"/>
                    <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">$</text>
                  </svg>
                ),
              },
              {
                name: 'Apple Pay',
                color: '#000000',
                svg: (
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                    <text x="0" y="14" fontSize="11" fontWeight="bold" fill="#000" fontFamily="system-ui">Apple</text>
                    <text x="0" y="20" fontSize="8" fill="#000" fontFamily="system-ui">Pay</text>
                  </svg>
                ),
              },
              {
                name: 'Google Pay',
                color: '#4285F4',
                svg: (
                  <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                    <text x="0" y="14" fontSize="10" fontWeight="500" fill="#4285F4" fontFamily="system-ui">G</text>
                    <text x="10" y="14" fontSize="10" fontWeight="500" fill="#EA4335" fontFamily="system-ui">o</text>
                    <text x="18" y="14" fontSize="10" fontWeight="500" fill="#FBBC05" fontFamily="system-ui">o</text>
                    <text x="0" y="20" fontSize="8" fill="#555" fontFamily="system-ui">Pay</text>
                  </svg>
                ),
              },
              {
                name: 'Zelle',
                color: '#6D1ED4',
                svg: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#6D1ED4"/>
                    <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white" fontFamily="system-ui">Z</text>
                  </svg>
                ),
              },
            ].map(({ name, svg }) => (
              <div key={name} className="payment-badge">
                {svg}
                <span>{name}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 24, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Payment collected after service is complete. No upfront payment required.
          </p>
        </div>
      </section>

      {/* ── REVIEWS SECTION ───────────────────────────────────────────────── */}
      <section id="reviews" style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Client Reviews</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>
              What Our Clients Say
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 12 }}>
              {[1,2,3,4,5].map(i => <span key={i} className="star-filled"><StarIcon /></span>)}
              <span style={{ marginLeft: 8, fontWeight: 700, color: 'var(--navy)' }}>5.0</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>· 50+ happy clients</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {reviews.map((review) => (
              <div key={review.name} className="review-card">
                <div style={{ display: 'flex', gap: 2, marginBottom: 14, color: 'var(--gold)' }}>
                  {[1,2,3,4,5].map(i => <StarIcon key={i} filled={i <= review.rating} />)}
                </div>
                <p style={{ fontSize: '0.93rem', color: 'var(--text)', lineHeight: 1.75, marginBottom: 20, fontStyle: 'italic' }}>
                  "{review.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy)' }}>{review.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <MapPinIcon />
                      {review.location}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{review.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Leave a review CTA */}
          <div style={{ marginTop: 48, textAlign: 'center', background: 'white', borderRadius: 20, padding: '36px 32px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(200,169,110,0.15)' }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.6rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
              Had a Great Experience?
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.93rem', lineHeight: 1.7 }}>
              Your review helps other Oklahoma families find reliable cleaning services. Call or text us directly — we'd love to hear from you.
            </p>
            <a href="tel:4058031234" className="btn-gold" style={{ padding: '14px 32px', borderRadius: 12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <PhoneIcon size={16} />
              405-803-1234
            </a>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREAS ─────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', background: 'white' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span className="section-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Coverage Area</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>
            We Travel to You
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 48, lineHeight: 1.8, maxWidth: 560, margin: '0 auto 48px' }}>
            Proudly serving all of <strong style={{ color: 'var(--navy)' }}>Oklahoma County</strong> and <strong style={{ color: 'var(--navy)' }}>Canadian County</strong>, Oklahoma. Including but not limited to:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 700, margin: '0 auto' }}>
            {[
              { county: 'Oklahoma County', cities: ['Oklahoma City', 'Edmond', 'Midwest City', 'Moore', 'Del City', 'Bethany', 'Warr Acres', 'Village', 'Nicoma Park'] },
              { county: 'Canadian County', cities: ['Yukon', 'Mustang', 'El Reno', 'Weatherford', 'Tuttle', 'Piedmont', 'Blanchard', 'Newcastle', 'Union City'] },
            ].map(({ county, cities }) => (
              <div key={county} style={{ background: 'var(--cream)', borderRadius: 16, padding: '28px 24px', border: '1px solid rgba(200,169,110,0.2)', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <span style={{ color: 'var(--gold)' }}><MapPinIcon /></span>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy)' }}>{county}</h3>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {cities.map((city) => (
                    <li key={city} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      <span style={{ color: 'var(--gold)', flexShrink: 0 }}><CheckIcon size={13} /></span>
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p style={{ marginTop: 28, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Don't see your city? Give us a call — we may still be able to accommodate you.
          </p>
        </div>
      </section>

      {/* ── BOOKING FORM ──────────────────────────────────────────────────── */}
      <section id="book-now" style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="section-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Get Started</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>
              Book Your Cleaning
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: 480, margin: '0 auto' }}>
              Fill out the form below and we'll get back to you promptly to confirm your appointment. Or call/text us directly.
            </p>
            <a href="tel:4058031234" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16, color: 'var(--navy)', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem' }}>
              <PhoneIcon size={18} />
              405-803-1234
            </a>
          </div>

          <div style={{ background: 'white', borderRadius: 24, padding: '40px 36px', boxShadow: '0 8px 48px rgba(0,0,0,0.08)', border: '1px solid rgba(200,169,110,0.15)' }}>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* ── REFERRAL BANNER ───────────────────────────────────────────────── */}
      <section style={{ padding: '60px 24px', background: 'var(--navy)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: 16 }}>🤝</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700, color: 'white', marginBottom: 16 }}>
            Earn Rewards for Referrals
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 28, fontSize: '1.02rem' }}>
            Know someone who needs a great cleaner? Send them our way and you'll both benefit. Ask us about our referral program when you call.
          </p>
          <a href="tel:4058031234" className="btn-gold" style={{ padding: '14px 32px', borderRadius: 12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <PhoneIcon size={16} />
            Ask About Referrals
          </a>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer style={{ background: '#060E1C', color: 'rgba(255,255,255,0.5)', padding: '48px 24px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SparkleIcon />
                </div>
                <div>
                  <div style={{ color: 'white', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.1 }}>Pristine Touch</div>
                  <div style={{ color: 'var(--gold)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Cleaning Services</div>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.8, maxWidth: 240 }}>
                Professional, reliable, and thorough cleaning for homes, apartments, Airbnbs, and retail spaces across central Oklahoma.
              </p>
            </div>
            <div>
              <h4 style={{ color: 'white', fontWeight: 700, marginBottom: 16, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Services</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['House Cleaning', 'Apartment Cleaning', 'Airbnb Turnover', 'Retail & Commercial', 'Move-In / Move-Out', 'Deep Clean'].map(s => (
                  <li key={s}><a href="#pricing" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s' }}>{s}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'white', fontWeight: 700, marginBottom: 16, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Service Areas</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem' }}>
                <li>Oklahoma County</li>
                <li>Canadian County</li>
                <li>Oklahoma City</li>
                <li>Edmond · Yukon · Mustang</li>
                <li>Moore · Bethany · El Reno</li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'white', fontWeight: 700, marginBottom: 16, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Contact</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.88rem' }}>
                <a href="tel:4058031234" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold)', textDecoration: 'none', fontWeight: 700, fontSize: '1.05rem' }}>
                  <PhoneIcon size={16} />
                  405-803-1234
                </a>
                <p style={{ lineHeight: 1.7 }}>Call or text to schedule.<br />We respond promptly.</p>
                <div style={{ marginTop: 8 }}>
                  <div style={{ color: 'white', fontWeight: 600, marginBottom: 4, fontSize: '0.82rem' }}>Hours</div>
                  <div>Mon–Sat: 8am – 6pm</div>
                  <div>Sun: By appointment</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, fontSize: '0.8rem' }}>
            <p>© 2025 Pristine Touch Cleaning Services · Oklahoma City, OK</p>
            <p>Serving Oklahoma County & Canadian County · Call 405-803-1234</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
