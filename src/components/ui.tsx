import { createContext, useContext, useRef, type ReactNode } from 'react'
import { Phone, X } from 'lucide-react'
import { BUSINESS } from '../content'

type Variant = 'primary' | 'secondary' | 'emergency' | 'onDark' | 'light'

const variants: Record<Variant, string> = {
  primary: 'bg-orange text-white hover:bg-orange-dark active:bg-orange-darker',
  secondary: 'border-2 border-navy bg-white text-navy hover:bg-mist active:bg-line/40',
  emergency: 'min-h-14 bg-navy text-white hover:bg-steel active:bg-navy-dark focus-visible:outline-orange',
  onDark: 'border-2 border-white text-white hover:bg-white/10 active:bg-white/20 focus-visible:outline-white',
  light: 'bg-white text-navy hover:bg-sand active:bg-line/40 focus-visible:outline-white',
}

export function buttonClass(variant: Variant, fullWidth = false) {
  return [
    'inline-flex min-h-13 items-center justify-center gap-2 rounded-[6px] px-5 py-3 text-center text-base leading-5 font-semibold transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-70',
    variants[variant],
    fullWidth ? 'w-full' : '',
  ].join(' ')
}

/* ---------- Call action ---------- */

const CallNoticeContext = createContext<() => void>(() => {})

/**
 * Until a verified phone number is configured, call buttons open an explanatory
 * notice instead of dialling a made-up number.
 */
export function CallNoticeProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const open = () => dialogRef.current?.showModal()
  return (
    <CallNoticeContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="call-notice-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[8px] p-0 text-navy backdrop:bg-navy/60"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="call-notice-title" className="type-h4">
              Phone number not added yet
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="-m-2 inline-flex size-11 shrink-0 items-center justify-center rounded-[6px] hover:bg-mist"
            >
              <X aria-hidden="true" className="size-6" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <p className="mt-3 text-supporting">
            In the live site, this button calls Kestrowe’s 24/7 line directly. This prototype doesn’t use a phone
            number until the business confirms it.
          </p>
          <p className="mt-3 text-supporting">
            If anyone is in immediate danger, move to safety and contact emergency services.
          </p>
          <button type="button" onClick={() => dialogRef.current?.close()} className={`mt-6 ${buttonClass('secondary', true)}`}>
            Close
          </button>
        </div>
      </dialog>
    </CallNoticeContext.Provider>
  )
}

export function CallButton({
  label,
  variant = 'emergency',
  fullWidth = false,
  className = '',
}: {
  label: string
  variant?: Variant
  fullWidth?: boolean
  className?: string
}) {
  const openNotice = useContext(CallNoticeContext)
  const classes = `${buttonClass(variant, fullWidth)} ${className}`
  const content = (
    <>
      <Phone aria-hidden="true" className="size-5 shrink-0" />
      {label}
    </>
  )
  if (BUSINESS.phone) {
    return (
      <a href={`tel:${BUSINESS.phone.replace(/[^\d+]/g, '')}`} className={classes}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" onClick={openNotice} className={classes}>
      {content}
    </button>
  )
}

/**
 * Kestrowe Roofing logo, supplied by the designer. The viewBox is cropped to the
 * artwork so the logo can be sized by height. `inverse` swaps the charcoal parts
 * to white for dark backgrounds.
 */
export function Logo({ inverse = false, className = '' }: { inverse?: boolean; className?: string }) {
  const dark = inverse ? '#FFFFFF' : '#232B30'
  const accent = '#DC582A'
  const font = "'Montserrat', 'Arial Black', 'Segoe UI', sans-serif"
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="95 92 410 272"
      role="img"
      aria-label="Kestrowe Roofing"
      className={`block w-auto ${className}`}
    >
      <polygon points="105,215 195,135 285,215 262,215 195,155 128,215" fill={dark} />
      <polygon points="145,215 195,170 245,215" fill="none" stroke={dark} strokeWidth="10" strokeLinejoin="miter" />
      <line x1="195" y1="155" x2="195" y2="215" stroke={dark} strokeWidth="10" />
      <line x1="195" y1="210" x2="168" y2="185" stroke={dark} strokeWidth="9" />
      <line x1="195" y1="210" x2="222" y2="185" stroke={dark} strokeWidth="9" />
      <line x1="128" y1="215" x2="262" y2="215" stroke={dark} strokeWidth="10" />

      <polygon points="212,138 232,138 318,215 294,215" fill={accent} />
      <polygon points="135,210 195,156 204,164 152,210" fill={accent} />

      <polygon points="250,148 300,102 350,148 334,148 300,117 266,148" fill={dark} />
      <polygon points="274,154 300,130 326,154 313,154 300,142 287,154" fill={accent} />

      <polygon points="302,162 412,146 355,198" fill={dark} />
      <polygon points="365,215 422,152 495,215 474,215 422,170 382,215" fill={dark} />
      <polygon points="388,215 422,178 462,215 447,215 422,192 401,215" fill={accent} />

      <text x="300" y="292" textAnchor="middle" fontFamily={font} fontWeight="800" fontSize="56" letterSpacing="2" fill={dark}>
        KESTROWE
      </text>
      <text x="300" y="352" textAnchor="middle" fontFamily={font} fontWeight="800" fontSize="52" letterSpacing="4" fill={accent}>
        ROOFING
      </text>
    </svg>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 md:px-8 ${className}`}>{children}</div>
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[13px] leading-4 font-bold tracking-[0.08em] uppercase ${className}`}>{children}</p>
}
