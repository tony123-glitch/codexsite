import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Menu } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const brand = {
  name: 'Nura Health',
  purpose: 'precision longevity medicine powered by biological data.',
  valueProps: [
    'Personalized biomarker diagnostics tuned to your biology',
    'Continuous longevity telemetry with clinician-grade signal analysis',
    'Actionable care protocols scheduled into your weekly rhythm',
  ],
  cta: 'Book Your Precision Assessment',
}

const navLinks = ['Method', 'Protocols', 'Membership', 'Contact']
const shufflerLabels = ['Genomic Baseline', 'Cellular Risk Map', 'Adaptive Protocol']
const feedMessages = [
  'Streaming metabolic variance across 47 biomarkers...',
  'Signal confidence elevated: circadian response +14%',
  'Clinician node synced. Updating longevity guidance model.',
]

const protocolSteps = [
  { step: '01', title: 'Decode', desc: 'Map molecular age signatures with high-resolution diagnostics to expose hidden longevity friction.' },
  { step: '02', title: 'Design', desc: 'Compose a precision intervention stack aligned to your biomarkers, routines, and clinical priorities.' },
  { step: '03', title: 'Refine', desc: 'Continuously recalibrate your protocol as live biological data shifts across your weekly rhythm.' },
]

export default function App() {
  const appRef = useRef(null)
  const heroRef = useRef(null)
  const protocolRef = useRef(null)
  const schedulerRef = useRef(null)
  const saveRef = useRef(null)
  const cursorRef = useRef(null)
  const dayRefs = useRef([])

  const [scrolled, setScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [cards, setCards] = useState(shufflerLabels)
  const [feedText, setFeedText] = useState('')
  const [activeDay, setActiveDay] = useState(1)

  const heroBg = useMemo(
    () => 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2200&q=80',
    [],
  )
  const textureBg = 'https://images.unsplash.com/photo-1473447198193-3dce63ff1ac8?auto=format&fit=crop&w=2200&q=80'

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), { threshold: 0.45 })
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCards((prev) => {
        const next = [...prev]
        const last = next.pop()
        next.unshift(last)
        return next
      })
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let messageIndex = 0
    let charIndex = 0
    let clearTimeoutId
    const interval = setInterval(() => {
      const current = feedMessages[messageIndex]
      charIndex += 1
      setFeedText(current.slice(0, charIndex))

      if (charIndex >= current.length) {
        clearTimeoutId = setTimeout(() => {
          charIndex = 0
          messageIndex = (messageIndex + 1) % feedMessages.length
          setFeedText('')
        }, 900)
      }
    }, 45)

    return () => {
      clearInterval(interval)
      clearTimeout(clearTimeoutId)
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 40,
        opacity: 0,
        duration: 1.15,
        stagger: 0.08,
        ease: 'power3.out',
      })

      gsap.utils.toArray('.manifest-line').forEach((line) => {
        gsap.from(line, {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 86%',
          },
        })
      })

      const protocolCards = gsap.utils.toArray('.protocol-card')
      protocolCards.forEach((card, i) => {
        if (i === protocolCards.length - 1) return
        gsap.to(card, {
          scale: 0.9,
          opacity: 0.5,
          filter: 'blur(20px)',
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: protocolRef.current,
            start: () => `top+=${i * window.innerHeight * 0.8} top`,
            end: () => `top+=${(i + 1) * window.innerHeight * 0.8} top`,
            scrub: true,
          },
        })
      })

      ScrollTrigger.create({
        trigger: protocolRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 2.6}`,
        pin: true,
        scrub: true,
      })

      gsap.to('.laser-line', {
        xPercent: 105,
        duration: 2.2,
        ease: 'none',
        repeat: -1,
      })

      gsap.to('.wave-path', {
        strokeDashoffset: 0,
        duration: 2.8,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to('.motif-rotate', {
        rotate: 360,
        transformOrigin: '50% 50%',
        duration: 18,
        ease: 'none',
        repeat: -1,
      })

      if (cursorRef.current && schedulerRef.current && saveRef.current && dayRefs.current.length) {
        const seq = [1, 3, 5]
        const bounds = schedulerRef.current.getBoundingClientRect()

        const runCursor = () => {
          const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
          tl.set(cursorRef.current, { opacity: 1, x: 0, y: 0, scale: 1 })

          seq.forEach((idx) => {
            const cell = dayRefs.current[idx]
            if (!cell) return
            const rect = cell.getBoundingClientRect()
            const x = rect.left - bounds.left + rect.width * 0.5
            const y = rect.top - bounds.top + rect.height * 0.35

            tl.to(cursorRef.current, { x, y, duration: 0.55, ease: 'power3.out' })
              .to(cursorRef.current, { scale: 0.9, duration: 0.09, ease: 'power2.inOut' })
              .to(cursorRef.current, { scale: 1, duration: 0.12, ease: 'power2.inOut' })
              .call(() => setActiveDay(idx))
          })

          const save = saveRef.current.getBoundingClientRect()
          const saveX = save.left - bounds.left + save.width * 0.5
          const saveY = save.top - bounds.top + save.height * 0.55

          tl.to(cursorRef.current, { x: saveX, y: saveY, duration: 0.6, ease: 'power3.out' })
            .to(cursorRef.current, { opacity: 0, duration: 0.3, ease: 'power2.inOut' })
        }

        runCursor()
      }
    }, appRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={appRef} className="bg-primary text-soft">
      <nav className={`fixed left-1/2 top-5 z-50 w-[94%] max-w-5xl -translate-x-1/2 rounded-[3rem] border px-4 py-3 transition-all duration-500 md:px-7 ${scrolled ? 'border-white/10 bg-soft/60 text-primary backdrop-blur-xl' : 'border-white/20 bg-transparent text-soft'}`}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-heading text-sm font-semibold md:text-base">{brand.name}</span>
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((label) => (
              <a key={label} href="#" className="floating-link text-sm">{label}</a>
            ))}
          </div>
          <button
            className="inline-flex md:hidden"
            aria-label="menu"
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            <Menu size={18} />
          </button>
          <button className="magnetic group relative hidden overflow-hidden rounded-[2rem] bg-accent px-5 py-2 text-xs font-semibold text-white md:block md:text-sm">
            <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative">Start</span>
          </button>
        </div>
        {mobileNavOpen && (
          <div className="mt-3 flex flex-col gap-2 rounded-[2rem] border border-white/10 bg-primary/85 p-4 md:hidden">
            {navLinks.map((label) => (
              <a key={label} href="#" className="floating-link text-sm">{label}</a>
            ))}
          </div>
        )}
      </nav>

      <header
        ref={heroRef}
        className="relative flex h-[100dvh] items-end overflow-hidden rounded-b-[3rem] px-6 pb-16 md:px-16 md:pb-20"
        style={{
          backgroundImage: `linear-gradient(to top, #0A0A14 5%, rgba(10,10,20,.75) 45%, rgba(10,10,20,.2)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl">
          <p className="hero-animate mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">Vapor Clinic / Tokyo Bio-Systems</p>
          <h1 className="hero-animate font-heading text-4xl font-extrabold leading-[0.95] md:text-7xl">Longevity intelligence beyond</h1>
          <h2 className="hero-animate font-drama text-6xl italic leading-[0.85] text-accent md:text-[10rem]">Limits.</h2>
          <p className="hero-animate mt-4 max-w-xl text-sm text-soft/85 md:text-base">{brand.name} — {brand.purpose}</p>
          <button className="hero-animate magnetic group relative mt-8 inline-flex overflow-hidden rounded-[2rem] bg-accent px-6 py-3 font-semibold text-white">
            <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative inline-flex items-center gap-2">{brand.cta} <ArrowRight size={16} /></span>
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
        <FeatureCardOne cards={cards} />
        <FeatureCardTwo text={feedText} />
        <FeatureCardThree
          activeDay={activeDay}
          schedulerRef={schedulerRef}
          dayRefs={dayRefs}
          saveRef={saveRef}
          cursorRef={cursorRef}
        />
      </section>

      <section className="relative overflow-hidden bg-dark px-6 py-24 md:px-14">
        <img src={textureBg} alt="Organic texture" className="absolute inset-0 h-full w-full object-cover opacity-[0.15]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="manifest-line mb-3 text-soft/70">Most longevity medicine focuses on: reactive care and broad population averages.</p>
          <p className="manifest-line max-w-4xl font-drama text-4xl italic leading-tight md:text-7xl">We focus on: <span className="text-accent">predictive biological precision</span> shaped around your signal.</p>
        </div>
      </section>

      <section ref={protocolRef} className="protocol-wrap relative bg-primary px-4 py-16 md:px-10">
        {protocolSteps.map((step, i) => (
          <article key={step.title} className="protocol-card absolute left-1/2 top-10 flex h-[82vh] w-[96%] max-w-5xl -translate-x-1/2 flex-col justify-between rounded-[3rem] border border-white/10 bg-dark/75 p-8 shadow-glow backdrop-blur-md md:p-12" style={{ zIndex: 20 - i }}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-accent">{step.step}</span>
              {i === 0 && <RotatingMotif />}
              {i === 1 && <LaserGrid />}
              {i === 2 && <Waveform />}
            </div>
            <div>
              <h3 className="font-heading text-4xl font-bold md:text-5xl">{step.title}</h3>
              <p className="mt-3 max-w-xl text-soft/80">{step.desc}</p>
            </div>
          </article>
        ))}
        <div className="h-[90vh]" />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h3 className="mb-8 font-heading text-3xl font-bold">Membership</h3>
        <div className="grid gap-6 md:grid-cols-3">
          {['Essential', 'Performance', 'Enterprise'].map((tier, i) => (
            <div key={tier} className={`rounded-[2rem] border p-7 ${i === 1 ? 'scale-[1.03] border-accent bg-primary shadow-glow ring-1 ring-accent/40' : 'border-white/10 bg-dark/60'}`}>
              <h4 className="font-heading text-xl font-semibold">{tier}</h4>
              <p className="mt-2 text-sm text-soft/75">{i === 1 ? 'For members pursuing aggressive longevity optimization.' : 'Structured care for steady biological improvement.'}</p>
              <p className="mt-6 font-mono text-3xl">{i === 0 ? '$490' : i === 1 ? '$1290' : 'Custom'}</p>
              <button className={`magnetic group relative mt-6 w-full overflow-hidden rounded-[2rem] px-4 py-3 font-semibold ${i === 1 ? 'bg-accent text-white' : 'bg-soft text-primary'}`}>
                <span className="absolute inset-0 -translate-x-full bg-black/10 transition-transform duration-300 group-hover:translate-x-0" />
                <span className="relative">{i === 1 ? brand.cta : 'Choose Plan'}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="rounded-t-[4rem] bg-dark px-8 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
          <div>
            <h4 className="font-heading text-xl font-semibold">{brand.name}</h4>
            <p className="mt-3 text-sm text-soft/70">Precision longevity medicine powered by biological data.</p>
          </div>
          <div>
            <p className="mb-3 font-heading">Navigate</p>
            <ul className="space-y-2 text-sm text-soft/75"><li>Method</li><li>Protocols</li><li>Membership</li></ul>
          </div>
          <div>
            <p className="mb-3 font-heading">Legal</p>
            <ul className="space-y-2 text-sm text-soft/75"><li>Privacy</li><li>Terms</li><li>Security</li></ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 p-4">
            <p className="mb-2 font-mono text-xs uppercase">System Operational</p>
            <div className="flex items-center gap-2 text-sm"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-400" />All diagnostic nodes active</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCardOne({ cards }) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-soft p-6 text-primary shadow-2xl">
      <h3 className="font-heading text-lg font-bold">Diagnostic Shuffler</h3>
      <p className="mt-1 text-sm text-primary/70">{brand.valueProps[0]}</p>
      <div className="relative mt-6 h-40">
        {cards.map((card, i) => (
          <div
            key={card}
            className="absolute inset-x-0 rounded-2xl border border-primary/10 bg-white p-3 transition-all duration-500"
            style={{
              top: `${i * 18}px`,
              zIndex: 10 - i,
              transform: `scale(${1 - i * 0.06})`,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <p className="font-mono text-xs text-primary/60">Sequence 0{i + 1}</p>
            <p className="mt-2 font-heading text-sm font-semibold">{card}</p>
          </div>
        ))}
      </div>
    </article>
  )
}

function FeatureCardTwo({ text }) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-soft p-6 text-primary shadow-2xl">
      <h3 className="font-heading text-lg font-bold">Telemetry Typewriter</h3>
      <p className="mt-1 text-sm text-primary/70">{brand.valueProps[1]}</p>
      <div className="mt-5 flex items-center gap-2 text-xs font-mono"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" />Live Feed</div>
      <div className="mt-4 min-h-28 rounded-xl bg-primary p-4 font-mono text-xs text-soft">
        {text}<span className="ml-1 inline-block h-4 w-2 animate-pulse bg-accent align-middle" />
      </div>
    </article>
  )
}

function FeatureCardThree({ activeDay, schedulerRef, dayRefs, saveRef, cursorRef }) {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  return (
    <article ref={schedulerRef} className="relative rounded-[2rem] border border-white/10 bg-soft p-6 text-primary shadow-2xl">
      <h3 className="font-heading text-lg font-bold">Cursor Protocol Scheduler</h3>
      <p className="mt-1 text-sm text-primary/70">{brand.valueProps[2]}</p>
      <div className="mt-5 grid grid-cols-7 gap-2 text-center font-mono text-xs">
        {days.map((day, i) => (
          <div
            key={`${day}-${i}`}
            ref={(el) => { dayRefs.current[i] = el }}
            className={`rounded-lg border p-2 transition ${i === activeDay ? 'border-accent bg-accent/20 scale-95' : 'border-primary/10 bg-white'}`}
          >
            {day}
          </div>
        ))}
      </div>
      <button ref={saveRef} className="magnetic group relative mt-6 overflow-hidden rounded-xl bg-primary px-4 py-2 text-xs text-white">
        <span className="absolute inset-0 -translate-x-full bg-accent/50 transition-transform duration-300 group-hover:translate-x-0" />
        <span className="relative">Save Protocol</span>
      </button>
      <svg ref={cursorRef} className="pointer-events-none absolute left-0 top-0 h-5 w-5 opacity-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 3l13 7-6 2 2 7-3 1-2-7-5 4z" className="text-accent" fill="currentColor" />
      </svg>
    </article>
  )
}

function RotatingMotif() {
  return (
    <svg width="92" height="92" viewBox="0 0 100 100" className="motif-rotate text-accent">
      <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="50" cy="50" r="16" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M15 50h70M50 15v70" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function LaserGrid() {
  return (
    <div className="relative h-20 w-44 overflow-hidden rounded-2xl border border-white/15 bg-primary/65">
      <div className="absolute inset-0 grid grid-cols-11 gap-1 p-3">
        {Array.from({ length: 44 }).map((_, i) => <span key={i} className="h-1 w-1 rounded-full bg-soft/25" />)}
      </div>
      <div className="laser-line absolute left-[-100%] top-1/2 h-[2px] w-full -translate-y-1/2 bg-accent shadow-[0_0_18px_#7B61FF]" />
    </div>
  )
}

function Waveform() {
  return (
    <svg width="180" height="70" viewBox="0 0 180 70" fill="none">
      <path d="M2 38h20l8-16 14 28 14-32 14 36 14-20 14 10 14-14h22" stroke="#7B61FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="wave-path" strokeDasharray="500" strokeDashoffset="500" />
    </svg>
  )
}
