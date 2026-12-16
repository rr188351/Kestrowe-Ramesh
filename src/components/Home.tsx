import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Mail, MapPin, Menu, Phone, TriangleAlert, X } from 'lucide-react'
import { BUSINESS, PROCESS_STEPS, SERVICES, TRUST_ITEMS } from '../content'
import { buttonClass, CallButton, Container, Eyebrow, Logo } from './ui'

const QUOTE_HREF = '#/quote/1'

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#trust', label: 'Warranty & credentials' },
  { href: '#areas', label: 'Service areas' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-white">
      {/* Utility row keeps the emergency call visible without opening the menu */}
      <div className="bg-navy text-white">
        <Container className="flex min-h-14 items-center justify-between gap-3 py-1.5">
          <p className="min-w-0 text-sm leading-5">
            <span className="font-semibold">24/7</span> emergency roof tarping after storms
          </p>
          <CallButton label="Call 24/7" variant="light" className="min-h-11! shrink-0 px-4! py-2!" />
        </Container>
      </div>

      <div className="border-b border-line">
        <Container className="flex min-h-18 items-center justify-between gap-4">
          <a href="#top" className="-mx-1 rounded-[4px] px-1 py-2" aria-label="Kestrowe Roofing, back to top">
            <Logo className="h-14 lg:h-16" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-[6px] px-3 py-3 font-semibold text-navy hover:bg-mist hover:underline"
              >
                {link.label}
              </a>
            ))}
            <a href={QUOTE_HREF} className={`ml-3 ${buttonClass('primary')} min-h-12!`}>
              Request a free inspection
            </a>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-11 items-center gap-2 rounded-[6px] px-3 font-semibold text-navy hover:bg-mist lg:hidden"
          >
            {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
            Menu
          </button>
        </Container>

        {open && (
          <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-white lg:hidden">
            <Container className="pt-2 pb-5">
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.href} className="border-b border-mist">
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-13 items-center justify-between font-semibold text-navy hover:underline"
                    >
                      {link.label}
                      <ArrowRight aria-hidden="true" className="size-5 text-steel" />
                    </a>
                  </li>
                ))}
              </ul>
              <a href={QUOTE_HREF} onClick={() => setOpen(false)} className={`mt-5 ${buttonClass('primary', true)}`}>
                Request a free inspection
              </a>
            </Container>
          </nav>
        )}
      </div>
    </header>
  )
}

function SectionHeading({
  id,
  eyebrow,
  title,
  copy,
  inverse = false,
}: {
  id: string
  eyebrow?: string
  title: string
  copy?: string
  inverse?: boolean
}) {
  return (
    <div className="max-w-[640px]">
      {eyebrow && <Eyebrow className={`mb-3 ${inverse ? 'text-[#F2C6A8]' : 'text-orange'}`}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`type-h2 ${inverse ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {copy && <p className={`mt-3 text-lg leading-7 ${inverse ? 'text-white/85' : 'text-supporting'}`}>{copy}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-12 pb-14 lg:pt-20 lg:pb-24">
      <Container className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <Eyebrow className="text-orange">Residential roofing in Hamilton and Niagara</Eyebrow>
          <h1 id="hero-title" className="type-h1 mt-3 max-w-[560px] text-navy">
            A dependable roof starts with a clear, honest assessment.
          </h1>
          <p className="mt-4 max-w-[520px] text-lg leading-7 text-supporting">
            Get help with a roof replacement, repair or storm damage. Start with a free roof inspection and a written
            quote.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={QUOTE_HREF} className={buttonClass('primary')}>
              Request a free inspection
            </a>
            <a href="#services" className={buttonClass('secondary')}>
              Explore roofing services
            </a>
          </div>
          <p className="mt-4 text-sm leading-5 text-supporting">
            Licensed and insured · Written quotes · 10-year workmanship warranty
          </p>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}Placeholder.jpg`}
          alt="Kestrowe roofing crew completing a residential roof in Hamilton and the Niagara Region."
          width={6240}
          height={4160}
          className="aspect-[8/5] w-full rounded-[8px] object-cover"
        />
      </Container>
    </section>
  )
}

function Trust() {
  return (
    <section id="trust" aria-labelledby="trust-title" className="bg-mist py-14 lg:py-20">
      <Container>
        <SectionHeading
          id="trust-title"
          eyebrow="Credentials and commitments"
          title="Know where you stand before work begins."
          copy="Start with a free roof inspection and review a written quote before deciding how to proceed."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {TRUST_ITEMS.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex min-h-22 gap-4 rounded-[8px] border border-line bg-white p-4 lg:flex-col lg:p-6">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[6px] bg-navy/[0.06] text-steel">
                <Icon aria-hidden="true" className="size-6" strokeWidth={2} />
              </span>
              <div>
                <h3 className="type-h4 text-navy">{title}</h3>
                <p className="mt-1 text-supporting">{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-2 underline-offset-4 hover:text-steel"
        >
          Request licence and insurance information
          <ArrowRight aria-hidden="true" className="size-5" />
        </a>
      </Container>
    </section>
  )
}

function Emergency() {
  return (
    <section id="emergency" aria-labelledby="emergency-title" className="py-12 lg:py-16">
      <Container>
        <div className="rounded-[8px] border-l-4 border-orange bg-sand p-6 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:p-10">
          <div className="max-w-[620px]">
            <TriangleAlert aria-hidden="true" className="size-8 text-orange" />
            <h2 id="emergency-title" className="type-h2 mt-4 text-navy">
              Water coming in after a storm?
            </h2>
            <p className="mt-3 text-lg leading-7 text-navy">
              Kestrowe provides 24/7 emergency roof tarping after storms. Call to explain what is happening at your
              property.
            </p>
          </div>
          <div className="mt-6 lg:mt-0 lg:w-[360px] lg:shrink-0">
            <CallButton label="Call the 24/7 emergency line" fullWidth />
            <p className="mt-5 text-sm leading-5 text-navy">
              Do not climb onto the roof. If anyone is in immediate danger, move to safety and contact emergency
              services.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Roofing services for Hamilton and Niagara homes"
          copy="Choose the service that best matches your property’s needs."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, description, icon: Icon }) => (
            <li key={title} className="rounded-[8px] border border-line bg-white p-5 lg:p-6">
              <Icon aria-hidden="true" className="size-8 text-steel" strokeWidth={2} />
              <h3 className="type-h3 mt-4 text-navy">{title}</h3>
              <p className="mt-2 text-supporting">{description}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-5 rounded-[8px] bg-navy p-5 text-white lg:p-6">
            <div>
              <h3 className="type-h3">Not sure what you need?</h3>
              <p className="mt-2 text-white/85">A free roof inspection is a good place to start.</p>
            </div>
            <a href={QUOTE_HREF} className={buttonClass('primary', true)}>
              Request a free inspection
            </a>
          </li>
        </ul>
      </Container>
    </section>
  )
}

function WhyKestrowe() {
  const reasons = [
    {
      title: 'Family-run and local',
      description: 'Founded in 2021 by an experienced local roofer, with four crews across the region.',
    },
    { title: 'Written scope and quote', description: 'See the proposed work in writing before you approve anything.' },
    {
      title: '10-year workmanship warranty',
      description: 'Ask about coverage and eligibility for completed work.',
    },
  ]
  return (
    <section id="why" aria-labelledby="why-title" className="bg-navy py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="why-title"
            eyebrow="Why Kestrowe"
            title="Local crews. Written commitments."
            copy="Kestrowe is a family-run roofing company founded in 2021 by an experienced local roofer. Four crews serve Hamilton and the Niagara Region."
            inverse
          />
          <a href="#contact" className={`mt-8 ${buttonClass('onDark')}`}>
            Ask about warranty coverage
          </a>
        </div>
        <ol className="divide-y divide-white/20 border-y border-white/20">
          {reasons.map((reason, i) => (
            <li key={reason.title} className="flex gap-4 py-5">
              <span aria-hidden="true" className="font-heading text-xl leading-7 font-bold text-[#F2C6A8]">
                0{i + 1}
              </span>
              <div>
                <h3 className="type-h4 text-white">{reason.title}</h3>
                <p className="mt-1 text-white/85">{reason.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          id="reviews-title"
          eyebrow="Customer feedback"
          title="What local homeowners say"
          copy="Read feedback from homeowners who have worked with Kestrowe."
        />
        <div className="mt-8 max-w-[640px] rounded-[8px] border-2 border-dashed border-line bg-mist p-6">
          <p className="font-semibold text-navy">[Verified customer review goes here]</p>
          <p className="mt-2 text-sm leading-5 text-supporting">
            Prototype placeholder. Add real, permission-cleared reviews with attribution before publishing, or hide this
            section until they are available.
          </p>
        </div>
      </Container>
    </section>
  )
}

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-mist py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            id="process-title"
            eyebrow="How it works"
            title="What happens after you get in touch"
            copy="Know the next step before making a decision. Requesting an inspection doesn’t commit you to any work."
          />
          <a href={QUOTE_HREF} className={`mt-8 hidden lg:inline-flex ${buttonClass('primary')}`}>
            Request a free inspection
          </a>
        </div>
        <div>
          <ol>
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                {i < PROCESS_STEPS.length - 1 && (
                  <span aria-hidden="true" className="absolute top-9 bottom-1 left-[15px] w-0.5 bg-line" />
                )}
                <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div className="pt-0.5">
                  <h3 className="type-h4 text-navy">{step.title}</h3>
                  <p className="mt-1 text-supporting">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href={QUOTE_HREF} className={`mt-8 lg:hidden ${buttonClass('primary', true)}`}>
            Request a free inspection
          </a>
        </div>
      </Container>
    </section>
  )
}

function ServiceAreas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="py-16 lg:py-24">
      <Container className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <SectionHeading
          id="areas-title"
          eyebrow="Service areas"
          title="Serving Hamilton and the Niagara Region"
          copy="Contact us to confirm whether we can service your property."
        />
        <div>
          <ul className="divide-y divide-line rounded-[8px] border border-line">
            {['Hamilton', 'Niagara Region'].map((area) => (
              <li key={area} className="flex min-h-14 items-center gap-3 px-4 font-semibold text-navy">
                <MapPin aria-hidden="true" className="size-5 text-orange" />
                {area}
              </li>
            ))}
          </ul>
          <a href="#contact" className={`mt-5 ${buttonClass('secondary', true)}`}>
            Confirm your service area
          </a>
        </div>
      </Container>
    </section>
  )
}

function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="pb-16 lg:pb-24">
      <Container>
        <div className="rounded-[8px] bg-navy px-5 py-14 text-white lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
          <div className="max-w-[560px]">
            <h2 id="final-cta-title" className="type-h2">
              Start with a free roof inspection.
            </h2>
            <p className="mt-3 text-lg leading-7 text-white/85">
              Tell us what’s happening at your property. We’ll review your request and contact you about the next step.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 lg:mt-0 lg:w-[320px] lg:shrink-0">
            <a href={QUOTE_HREF} className={buttonClass('primary', true)}>
              Request a free inspection
            </a>
            <CallButton label="Call Kestrowe" variant="onDark" fullWidth />
          </div>
        </div>
      </Container>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" aria-labelledby="footer-title" className="bg-navy-dark pt-12 pb-6 text-white">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <h2 id="footer-title">
              <Logo inverse className="h-20 lg:h-24" />
            </h2>
            <p className="mt-3 max-w-[340px] text-white/85">
              Family-run residential roofing in Hamilton and the Niagara Region.
            </p>
            <CallButton label="Call 24/7" variant="light" className="mt-5" />
          </div>

          <div>
            <h3 className="type-h4">Contact</h3>
            <ul className="mt-3 space-y-1 text-white/85">
              <li className="flex min-h-11 items-center gap-3">
                <Phone aria-hidden="true" className="size-5 shrink-0" />
                {BUSINESS.phone ?? BUSINESS.phonePlaceholder}
              </li>
              <li className="flex min-h-11 items-center gap-3">
                <Mail aria-hidden="true" className="size-5 shrink-0" />
                {BUSINESS.email ? (
                  <a href={`mailto:${BUSINESS.email}`} className="underline underline-offset-4">
                    {BUSINESS.email}
                  </a>
                ) : (
                  BUSINESS.emailPlaceholder
                )}
              </li>
              <li className="flex min-h-11 items-center gap-3">
                <MapPin aria-hidden="true" className="size-5 shrink-0" />
                Hamilton and the Niagara Region
              </li>
            </ul>
            <p className="mt-3 text-sm leading-5 text-white/75">
              Contact us for licence and insurance information, warranty coverage or to confirm your service area.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="type-h4">Explore</h3>
            <ul className="mt-3">
              {[
                ['#services', 'Services'],
                ['#trust', 'Warranty & credentials'],
                ['#process', 'How it works'],
                ['#areas', 'Service areas'],
                [QUOTE_HREF, 'Request a free inspection'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center text-white/85 hover:text-white hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6 text-[13px] leading-[18px] text-white/70">
          <p>© {new Date().getFullYear()} Kestrowe Roofing. Licensed and insured.</p>
          <p className="mt-1">Prototype: contact details and credential wording must be verified before publishing.</p>
        </div>
      </Container>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-[6px] bg-white px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <span id="top" />
        <Hero />
        <Trust />
        <Emergency />
        <Services />
        <WhyKestrowe />
        <Reviews />
        <Process />
        <ServiceAreas />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
