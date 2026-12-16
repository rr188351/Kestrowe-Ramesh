import { useCallback, useEffect, useState } from 'react'
import Home from './components/Home'
import QuoteFlow, { EMPTY_QUOTE, TOTAL_STEPS, type QuoteData, type Receipt } from './components/QuoteFlow'
import { CallNoticeProvider } from './components/ui'

type Route = { view: 'home' } | { view: 'quote'; step: number | 'sent' }

function parseHash(hash: string): Route {
  const match = hash.match(/^#\/quote\/(\d+|sent)$/)
  if (!match) return hash.startsWith('#/quote') ? { view: 'quote', step: 1 } : { view: 'home' }
  if (match[1] === 'sent') return { view: 'quote', step: 'sent' }
  return { view: 'quote', step: Math.min(Math.max(Number(match[1]), 1), TOTAL_STEPS) }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  const [data, setDataState] = useState<QuoteData>(EMPTY_QUOTE)
  const [furthestStep, setFurthestStep] = useState(1)
  const [editing, setEditing] = useState(false)
  const [receipt, setReceipt] = useState<Receipt | null>(null)

  useEffect(() => {
    document.title = 'Kestrowe Roofing | Hamilton and Niagara residential roofing'
    document.documentElement.lang = 'en-CA'
    const onHashChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const replaceHash = (hash: string) => {
    window.history.replaceState(null, '', hash)
    setRoute(parseHash(hash))
  }

  // Keep browser navigation consistent with the form: no skipping ahead, no receipt without a submission.
  useEffect(() => {
    if (route.view !== 'quote') return
    if (route.step === 'sent' && !receipt) replaceHash('#/quote/1')
    else if (typeof route.step === 'number' && route.step > furthestStep) replaceHash(`#/quote/${furthestStep}`)
  }, [route, furthestStep, receipt])

  // Returning to the homepage: honour section anchors, otherwise start at the top.
  useEffect(() => {
    if (route.view !== 'home') return
    const id = window.location.hash.slice(1)
    const target = id && !id.startsWith('/') ? document.getElementById(id) : null
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0 })
  }, [route.view])

  const goToStep = useCallback((step: number, options?: { editing?: boolean }) => {
    setEditing(!!options?.editing)
    setFurthestStep((f) => Math.max(f, step))
    window.location.hash = `#/quote/${step}`
  }, [])

  const onSubmitted = (r: Receipt) => {
    setReceipt(r)
    setDataState(EMPTY_QUOTE)
    setFurthestStep(1)
    setEditing(false)
    replaceHash('#/quote/sent')
  }

  return (
    <CallNoticeProvider>
      {route.view === 'home' ? (
        <Home />
      ) : (
        <QuoteFlow
          step={route.step}
          data={data}
          setData={setDataState}
          editing={editing && route.step !== TOTAL_STEPS}
          receipt={receipt}
          goToStep={goToStep}
          onSubmitted={onSubmitted}
        />
      )}
    </CallNoticeProvider>
  )
}
