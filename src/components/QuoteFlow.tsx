import { useEffect, useRef, useState, type ChangeEvent, type RefObject } from 'react'
import { ArrowLeft, CircleAlert, CircleCheck, Pencil, TriangleAlert, Upload, X } from 'lucide-react'
import { PROPERTY_TYPES, PROVINCES, ROLES, SERVICE_OPTIONS, STOREYS } from '../content'
import { buttonClass, CallButton, Container, Logo } from './ui'

export const TOTAL_STEPS = 7
const STEP_NAMES = ['Service', 'Urgency', 'Location', 'Property', 'Contact', 'Details and photos', 'Review']
const MAX_PHOTOS = 5
const MAX_PHOTO_BYTES = 10 * 1024 * 1024
const OTHER_SERVICE = 'Other roofing request'

export type Photo = { id: string; file: File }

export type QuoteData = {
  service: string
  urgency: '' | 'yes' | 'unsure' | 'no'
  street: string
  unit: string
  city: string
  province: string
  postal: string
  propertyType: string
  role: string
  storeys: string
  name: string
  method: '' | 'phone' | 'email'
  phone: string
  email: string
  details: string
  photos: Photo[]
}

export const EMPTY_QUOTE: QuoteData = {
  service: '',
  urgency: '',
  street: '',
  unit: '',
  city: '',
  province: 'Ontario',
  postal: '',
  propertyType: '',
  role: '',
  storeys: '',
  name: '',
  method: '',
  phone: '',
  email: '',
  details: '',
  photos: [],
}

export type Receipt = { name: string; service: string; method: string; urgent: boolean }

const URGENCY_LABELS: Record<Exclude<QuoteData['urgency'], ''>, string> = {
  yes: 'Yes — active water entry or exposed roof',
  unsure: 'I’m not sure',
  no: 'No — this is a planned repair or replacement',
}

const POSTAL_RE = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i

export function formatPostal(value: string) {
  const compact = value.toUpperCase().replace(/\s+/g, '')
  return compact.length === 6 ? `${compact.slice(0, 3)} ${compact.slice(3)}` : value.toUpperCase().trim()
}

type Errors = Record<string, string>

export function validateStep(step: number, d: QuoteData): Errors {
  const e: Errors = {}
  if (step === 1 && !d.service) e.service = 'Select a roofing service, or choose ‘Not sure.’'
  if (step === 2 && !d.urgency) e.urgency = 'Select whether the roofing issue is urgent.'
  if (step === 3) {
    if (d.street.trim().length < 3) e.street = 'Enter the property’s street address.'
    if (!d.city.trim()) e.city = 'Enter the city or community.'
    if (!d.province) e.province = 'Select a province.'
    if (!POSTAL_RE.test(d.postal.trim())) e.postal = 'Enter a valid Canadian postal code, such as L8P 1A1.'
  }
  if (step === 4 && !d.propertyType) e.propertyType = 'Select a property type, or choose ‘Not sure.’'
  if (step === 5) {
    if (!d.name.trim()) e.name = 'Enter your name.'
    if (!d.method) e.method = 'Choose how you’d like us to contact you.'
    if (d.method === 'phone' && d.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').length !== 10)
      e.phone = 'Enter a valid phone number.'
    if (d.method === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()))
      e.email = 'Enter a valid email address.'
  }
  if (step === 6 && d.service === OTHER_SERVICE && !d.details.trim()) e.details = 'Describe the roofing request.'
  return e
}

/* ---------- Form primitives ---------- */

const inputClass = (invalid: boolean) =>
  `mt-2 block min-h-13 w-full rounded-[6px] border bg-white px-4 py-3 text-base text-navy hover:border-navy focus:outline-3 focus:outline-offset-1 focus:outline-navy ${
    invalid ? 'border-2 border-error' : 'border-muted'
  }`

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-error">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span>{message}</span>
    </p>
  )
}

function TextField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  optional,
  hint,
  type = 'text',
  autoComplete,
  inputMode,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  onBlur?: () => void
  error?: string
  optional?: boolean
  hint?: string
  type?: string
  autoComplete?: string
  inputMode?: 'text' | 'tel' | 'email'
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-navy">
        {label} {optional ? <span className="font-normal text-supporting">(optional)</span> : null}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm leading-5 text-supporting">
          {hint}
        </p>
      )}
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        required={!optional}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={inputClass(!!error)}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  optional,
  error,
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
  optional?: boolean
  error?: string
  autoComplete?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-navy">
        {label} {optional ? <span className="font-normal text-supporting">(optional)</span> : null}
      </label>
      <select
        id={id}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass(!!error)}
      >
        {optional && <option value="">Choose an option</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}

function RadioCards({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string
  legend: string
  options: { value: string; label: string }[]
  value: string
  onChange: (v: string) => void
  error?: string
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="font-semibold text-navy">{legend}</legend>
      <FieldError id={`${name}-error`} message={error} />
      <div className="mt-3 space-y-3">
        {options.map((option, i) => {
          const checked = value === option.value
          return (
            <label
              key={option.value}
              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-[6px] border px-4 py-3 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy ${
                checked
                  ? 'border-2 border-navy bg-mist font-semibold'
                  : error
                    ? 'border-error hover:bg-mist'
                    : 'border-muted hover:border-navy hover:bg-mist'
              }`}
            >
              <input
                id={`${name}-${i}`}
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="size-6 shrink-0 accent-navy focus:outline-none"
              />
              <span className="text-navy">{option.label}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function ErrorSummary({ errors, summaryRef }: { errors: Errors; summaryRef: RefObject<HTMLDivElement | null> }) {
  const entries = Object.entries(errors)
  if (entries.length < 2) return null
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby="error-summary-title"
      className="mb-6 rounded-[8px] border-2 border-error bg-white p-4"
    >
      <h2 id="error-summary-title" className="flex items-center gap-2 font-semibold text-error">
        <CircleAlert aria-hidden="true" className="size-5" />
        Check {entries.length} answers before continuing
      </h2>
      <ul className="mt-2 list-disc space-y-1 pl-8">
        {entries.map(([field, message]) => (
          <li key={field}>
            <a href={`#${fieldTargetId(field)}`} className="text-error underline underline-offset-2" onClick={(e) => {
              e.preventDefault()
              document.getElementById(fieldTargetId(field))?.focus()
            }}>
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const RADIO_FIELDS = new Set(['service', 'urgency', 'propertyType', 'method'])
const fieldTargetId = (field: string) => (RADIO_FIELDS.has(field) ? `${field}-0` : field)

/* ---------- Main flow ---------- */

type Props = {
  step: number | 'sent'
  data: QuoteData
  setData: (updater: (d: QuoteData) => QuoteData) => void
  editing: boolean
  receipt: Receipt | null
  goToStep: (step: number, options?: { editing?: boolean }) => void
  onSubmitted: (receipt: Receipt) => void
}

export default function QuoteFlow({ step, data, setData, editing, receipt, goToStep, onSubmitted }: Props) {
  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-line bg-white">
        <Container className="flex min-h-18 max-w-[720px]! items-center justify-between gap-3">
          <a href="#/" className="-mx-1 rounded-[4px] px-1 py-2" aria-label="Kestrowe Roofing, return to homepage">
            <Logo className="h-12 sm:h-14" />
          </a>
          <CallButton label="Call 24/7" variant="emergency" className="min-h-11! px-4! py-2!" />
        </Container>
      </header>
      <main>
        <Container className="max-w-[720px]! py-8 lg:py-12">
          {step === 'sent' ? (
            receipt && <Confirmation receipt={receipt} />
          ) : (
            <StepScreen
              key={step}
              step={step}
              data={data}
              setData={setData}
              editing={editing}
              goToStep={goToStep}
              onSubmitted={onSubmitted}
            />
          )}
        </Container>
      </main>
    </div>
  )
}

function StepScreen({
  step,
  data,
  setData,
  editing,
  goToStep,
  onSubmitted,
}: Omit<Props, 'step' | 'receipt'> & { step: number }) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const [attempted, setAttempted] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    headingRef.current?.focus()
    window.scrollTo({ top: 0 })
  }, [])

  const errors = attempted ? validateStep(step, data) : {}
  const update = <K extends keyof QuoteData>(key: K, value: QuoteData[K]) => setData((d) => ({ ...d, [key]: value }))
  const urgent = data.urgency === 'yes' || data.urgency === 'unsure'

  const handleContinue = () => {
    const found = validateStep(step, data)
    if (Object.keys(found).length) {
      setAttempted(true)
      const keys = Object.keys(found)
      requestAnimationFrame(() => {
        if (keys.length > 1) summaryRef.current?.focus()
        else document.getElementById(fieldTargetId(keys[0]))?.focus()
      })
      return
    }
    goToStep(editing ? TOTAL_STEPS : step + 1)
  }

  const handleSubmit = () => {
    for (let s = 1; s < TOTAL_STEPS; s++) {
      if (Object.keys(validateStep(s, data)).length) {
        goToStep(s, { editing: true })
        return
      }
    }
    setSending(true)
    // Prototype: no backend is connected, so submission is simulated locally.
    window.setTimeout(() => {
      onSubmitted({
        name: data.name.trim().split(/\s+/)[0],
        service: data.service,
        method: data.method === 'phone' ? 'Phone' : 'Email',
        urgent,
      })
    }, 900)
  }

  const { title, description } = STEP_COPY[step - 1]
  const isReview = step === TOTAL_STEPS

  return (
    <>
      {/* Progress */}
      <div>
        <p className="text-sm leading-5 font-semibold text-supporting">
          Step {step} of {TOTAL_STEPS} — {STEP_NAMES[step - 1]}
        </p>
        <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-[3px] bg-line/60">
          <div className="h-full rounded-[3px] bg-navy" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>
      </div>

      <div className="mt-6 rounded-[8px] border border-line bg-white p-5 sm:p-8">
        <h1 ref={headingRef} tabIndex={-1} className="type-h2 text-navy focus:outline-none">
          {title}
        </h1>
        <p className="mt-3 text-lg leading-7 text-supporting">{description}</p>

        <div className="mt-6">
          <ErrorSummary errors={errors} summaryRef={summaryRef} />

          {step === 1 && (
            <RadioCards
              name="service"
              legend="Roofing service"
              value={data.service}
              onChange={(v) => update('service', v)}
              options={SERVICE_OPTIONS.map((o) => ({ value: o, label: o }))}
              error={errors.service}
            />
          )}

          {step === 2 && (
            <>
              <RadioCards
                name="urgency"
                legend="Is the issue urgent?"
                value={data.urgency}
                onChange={(v) => update('urgency', v as QuoteData['urgency'])}
                options={Object.entries(URGENCY_LABELS).map(([value, label]) => ({ value, label }))}
                error={errors.urgency}
              />
              <div aria-live="polite">
                {urgent && (
                  <div className="mt-6 rounded-[8px] border-l-4 border-orange bg-sand p-5">
                    <h2 className="flex items-center gap-2 type-h4 text-navy">
                      <TriangleAlert aria-hidden="true" className="size-6 text-orange" />
                      Need help now? Call us.
                    </h2>
                    <p className="mt-2 text-navy">
                      Do not wait for an online response if you need urgent help. Kestrowe provides 24/7 emergency
                      roof tarping after storms.
                    </p>
                    <CallButton label="Call the 24/7 emergency line" fullWidth className="mt-4" />
                    <p className="mt-4 text-sm leading-5 text-navy">
                      Do not climb onto the roof. If anyone is in immediate danger, move to safety and contact
                      emergency services.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          {step === 3 && <LocationStep data={data} update={update} errors={errors} />}

          {step === 4 && (
            <div className="space-y-6">
              <RadioCards
                name="propertyType"
                legend="Property type"
                value={data.propertyType}
                onChange={(v) => update('propertyType', v)}
                options={PROPERTY_TYPES.map((o) => ({ value: o, label: o }))}
                error={errors.propertyType}
              />
              <SelectField id="role" label="Your role" value={data.role} onChange={(v) => update('role', v)} options={ROLES} optional />
              <SelectField
                id="storeys"
                label="Number of storeys"
                value={data.storeys}
                onChange={(v) => update('storeys', v)}
                options={STOREYS}
                optional
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <TextField id="name" label="Full name" value={data.name} onChange={(v) => update('name', v)} error={errors.name} autoComplete="name" />
              <RadioCards
                name="method"
                legend="Preferred contact method"
                value={data.method}
                onChange={(v) => update('method', v as QuoteData['method'])}
                options={[
                  { value: 'phone', label: 'Phone' },
                  { value: 'email', label: 'Email' },
                ]}
                error={errors.method}
              />
              {data.method === 'phone' && (
                <TextField id="phone" label="Phone number" type="tel" inputMode="tel" value={data.phone} onChange={(v) => update('phone', v)} error={errors.phone} autoComplete="tel" hint="Example: 905-555-0123" />
              )}
              {data.method === 'email' && (
                <TextField id="email" label="Email address" type="email" inputMode="email" value={data.email} onChange={(v) => update('email', v)} error={errors.email} autoComplete="email" />
              )}
              <p className="text-sm leading-5 text-supporting">
                Kestrowe uses these details only to respond to this request.
              </p>
            </div>
          )}

          {step === 6 && <DetailsStep data={data} update={update} errors={errors} />}

          {isReview && <ReviewStep data={data} goToStep={goToStep} />}
        </div>

        {/* Actions */}
        <div className="mt-8 border-t border-mist pt-6">
          {isReview ? (
            <>
              <button type="button" onClick={handleSubmit} disabled={sending} aria-busy={sending} className={buttonClass('primary', true)}>
                {sending ? 'Sending…' : urgent ? 'Send follow-up request' : 'Send quote request'}
              </button>
              {urgent && <CallButton label="Call the 24/7 emergency line" fullWidth className="mt-3" />}
              <p className="mt-3 text-sm leading-5 text-supporting">
                Prototype note: this demo doesn’t send your details anywhere.
              </p>
            </>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className={buttonClass(step === 2 && urgent ? 'secondary' : 'primary', true)}
            >
              {editing
                ? 'Save and return to review'
                : step === 2 && urgent
                  ? 'Continue for follow-up'
                  : step === 6
                    ? 'Review request'
                    : 'Continue'}
            </button>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-[6px] px-2 font-semibold text-navy hover:bg-mist"
              >
                <ArrowLeft aria-hidden="true" className="size-5" />
                Back
              </button>
            ) : (
              <a href="#/" className="inline-flex min-h-11 items-center gap-2 rounded-[6px] px-2 font-semibold text-navy hover:bg-mist">
                <ArrowLeft aria-hidden="true" className="size-5" />
                Back to homepage
              </a>
            )}
            {step > 1 && (
              <a href="#/" className="inline-flex min-h-11 items-center rounded-[6px] px-2 text-supporting underline underline-offset-4 hover:text-navy">
                Return to homepage
              </a>
            )}
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-sm leading-5 text-supporting">
        Your answers are kept while this tab stays open.
      </p>
    </>
  )
}

const STEP_COPY = [
  { title: 'What can we help with?', description: 'Choose the option that best matches your project.' },
  {
    title: 'Is this an emergency?',
    description: 'Tell us if water is coming in, the roof is exposed, or you’re unsure.',
  },
  { title: 'Where is the property?', description: 'Enter the address where the roofing work is needed.' },
  { title: 'What type of property is it?', description: 'Choose the description that comes closest.' },
  {
    title: 'How should Kestrowe contact you?',
    description: 'Choose how you’d like to hear from us and enter the details we need.',
  },
  {
    title: 'Add any helpful project details',
    description:
      'Tell us what you’ve noticed. If it’s safe, you can attach photos taken indoors or from the ground. Do not climb onto the roof.',
  },
  { title: 'Review your request', description: 'Check your details before sending them to Kestrowe Roofing.' },
]

type StepProps = {
  data: QuoteData
  update: <K extends keyof QuoteData>(key: K, value: QuoteData[K]) => void
  errors: Errors
}

function LocationStep({ data, update, errors }: StepProps) {
  const postalValid = POSTAL_RE.test(data.postal.trim())
  const mayBeOutside = data.province !== 'Ontario' || (postalValid && !data.postal.trim().toUpperCase().startsWith('L'))
  return (
    <div className="space-y-6">
      <TextField id="street" label="Street address" value={data.street} onChange={(v) => update('street', v)} error={errors.street} autoComplete="address-line1" />
      <TextField id="unit" label="Unit" value={data.unit} onChange={(v) => update('unit', v)} optional autoComplete="address-line2" />
      <TextField id="city" label="City or community" value={data.city} onChange={(v) => update('city', v)} error={errors.city} autoComplete="address-level2" />
      <SelectField id="province" label="Province" value={data.province} onChange={(v) => update('province', v)} options={PROVINCES} error={errors.province} autoComplete="address-level1" />
      <TextField
        id="postal"
        label="Postal code"
        value={data.postal}
        onChange={(v) => update('postal', v)}
        onBlur={() => update('postal', formatPostal(data.postal))}
        error={errors.postal}
        autoComplete="postal-code"
        hint="Example: L8P 1A1"
      />
      <div aria-live="polite">
        {mayBeOutside && (
          <p className="rounded-[6px] bg-sand p-4 text-navy">
            This address may be outside our usual area. Kestrowe will need to confirm service availability, but you
            can still continue.
          </p>
        )}
      </div>
    </div>
  )
}

function DetailsStep({ data, update, errors }: StepProps) {
  const [photoErrors, setPhotoErrors] = useState<string[]>([])
  const [status, setStatus] = useState('')
  const required = data.service === OTHER_SERVICE

  const addPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    e.target.value = ''
    const next = [...data.photos]
    const problems = new Set<string>()
    for (const file of files) {
      if (!['image/jpeg', 'image/png'].includes(file.type)) problems.add('Choose a JPEG or PNG photo.')
      else if (file.size > MAX_PHOTO_BYTES) problems.add(`“${file.name}” is over 10 MB.`)
      else if (next.length >= MAX_PHOTOS) problems.add('You can add up to five photos.')
      else next.push({ id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`, file })
    }
    const added = next.length - data.photos.length
    update('photos', next)
    setPhotoErrors([...problems])
    setStatus(added ? `${added} photo${added > 1 ? 's' : ''} added. ${next.length} of ${MAX_PHOTOS} selected.` : '')
  }

  const removePhoto = (photo: Photo) => {
    const next = data.photos.filter((p) => p.id !== photo.id)
    update('photos', next)
    setPhotoErrors([])
    setStatus(`${photo.file.name} removed. ${next.length} of ${MAX_PHOTOS} selected.`)
  }

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="details" className="font-semibold text-navy">
          What have you noticed? {!required && <span className="font-normal text-supporting">(optional)</span>}
        </label>
        <textarea
          id="details"
          value={data.details}
          onChange={(e) => update('details', e.target.value)}
          aria-invalid={errors.details ? true : undefined}
          aria-describedby={errors.details ? 'details-error' : undefined}
          rows={5}
          className={`${inputClass(!!errors.details)} min-h-32 resize-y`}
        />
        <FieldError id="details-error" message={errors.details} />
      </div>

      <div>
        <p id="photos-label" className="font-semibold text-navy">
          Photos <span className="font-normal text-supporting">(optional)</span>
        </p>
        <p id="photos-hint" className="mt-1 text-sm leading-5 text-supporting">
          Up to five JPEG or PNG files, 10 MB each.
        </p>
        <label
          className={`mt-3 ${buttonClass('secondary')} cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy ${
            data.photos.length >= MAX_PHOTOS ? 'pointer-events-none opacity-60' : ''
          }`}
        >
          <Upload aria-hidden="true" className="size-5" />
          Choose photos
          <input
            type="file"
            accept="image/jpeg,image/png"
            multiple
            disabled={data.photos.length >= MAX_PHOTOS}
            aria-describedby="photos-hint"
            onChange={addPhotos}
            className="sr-only"
          />
        </label>

        <div aria-live="polite" className="sr-only">
          {status}
        </div>
        {photoErrors.map((message) => (
          <FieldError key={message} id="photos-error" message={message} />
        ))}

        {data.photos.length > 0 && (
          <ul aria-labelledby="photos-label" className="mt-4 divide-y divide-mist rounded-[6px] border border-line">
            {data.photos.map((photo) => (
              <li key={photo.id} className="flex items-center gap-3 px-4 py-2">
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-success" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-navy">{photo.file.name}</p>
                  <p className="text-sm leading-5 text-supporting">
                    Ready · {(photo.file.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removePhoto(photo)}
                  className="inline-flex min-h-11 items-center gap-1 rounded-[6px] px-2 font-semibold text-navy hover:bg-mist"
                >
                  <X aria-hidden="true" className="size-5" />
                  Remove<span className="sr-only"> {photo.file.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function ReviewStep({ data, goToStep }: { data: QuoteData; goToStep: Props['goToStep'] }) {
  const groups: { step: number; title: string; rows: [string, string][] }[] = [
    { step: 1, title: 'Service', rows: [['Service', data.service]] },
    { step: 2, title: 'Urgency', rows: [['Urgent', data.urgency ? URGENCY_LABELS[data.urgency] : '']] },
    {
      step: 3,
      title: 'Property location',
      rows: [
        ['Address', [data.unit && `Unit ${data.unit}`, data.street].filter(Boolean).join(', ')],
        ['City or community', data.city],
        ['Province', data.province],
        ['Postal code', data.postal],
      ],
    },
    {
      step: 4,
      title: 'Property',
      rows: [
        ['Property type', data.propertyType],
        ['Your role', data.role || 'Not provided'],
        ['Storeys', data.storeys || 'Not provided'],
      ],
    },
    {
      step: 5,
      title: 'Contact',
      rows: [
        ['Name', data.name],
        ['Preferred method', data.method === 'phone' ? `Phone · ${data.phone}` : `Email · ${data.email}`],
      ],
    },
    {
      step: 6,
      title: 'Details and photos',
      rows: [
        ['Details', data.details || 'Not provided'],
        ['Photos', data.photos.length ? data.photos.map((p) => p.file.name).join(', ') : 'None'],
      ],
    },
  ]
  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <section key={group.step} aria-labelledby={`review-${group.step}`} className="rounded-[6px] border border-line p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 id={`review-${group.step}`} className="type-h4 text-navy">
              {group.title}
            </h2>
            <button
              type="button"
              onClick={() => goToStep(group.step, { editing: true })}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[6px] px-2 font-semibold text-navy underline underline-offset-4 hover:bg-mist"
            >
              <Pencil aria-hidden="true" className="size-4" />
              Edit<span className="sr-only"> {group.title.toLowerCase()}</span>
            </button>
          </div>
          <dl className="mt-2 space-y-2">
            {group.rows.map(([label, value]) => (
              <div key={label} className="sm:grid sm:grid-cols-[160px_1fr] sm:gap-4">
                <dt className="text-sm leading-6 text-supporting">{label}</dt>
                <dd className="break-words text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}

function Confirmation({ receipt }: { receipt: Receipt }) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    headingRef.current?.focus()
    window.scrollTo({ top: 0 })
  }, [])
  return (
    <div className="rounded-[8px] border border-line bg-white p-5 sm:p-8">
      <p className="flex items-center gap-2 font-semibold text-success">
        <CircleCheck aria-hidden="true" className="size-8" />
        Request received
      </p>
      <h1 ref={headingRef} tabIndex={-1} className="type-h2 mt-4 text-navy focus:outline-none">
        Your request has been sent
      </h1>
      <p className="mt-3 text-lg leading-7 text-supporting">
        {receipt.name ? `Thank you, ${receipt.name}. ` : ''}We’ll review your request and contact you using your
        preferred method. This is not an appointment confirmation.
      </p>

      {receipt.urgent && (
        <div className="mt-6 rounded-[8px] border-l-4 border-orange bg-sand p-5">
          <p className="font-semibold text-navy">Do not wait for an online response if you need urgent help.</p>
          <CallButton label="Call the 24/7 emergency line" fullWidth className="mt-4" />
        </div>
      )}

      <dl className="mt-6 divide-y divide-mist rounded-[6px] border border-line">
        {[
          ['Service', receipt.service],
          ['Preferred contact', receipt.method],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-wrap justify-between gap-2 px-4 py-3">
            <dt className="text-supporting">{label}</dt>
            <dd className="font-semibold text-navy">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="type-h4 mt-8 text-navy">What happens next</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-supporting">
        <li>Kestrowe reviews your request.</li>
        <li>The team contacts you to clarify details and arrange an inspection if appropriate.</li>
        <li>You receive a written quote to review before deciding.</li>
      </ol>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#/" className={buttonClass('primary')}>
          Return to homepage
        </a>
        <a href="#services" className={buttonClass('secondary')}>
          Explore services
        </a>
      </div>
      <p className="mt-4 text-sm leading-5 text-supporting">Prototype note: no details were sent in this demo.</p>
    </div>
  )
}
