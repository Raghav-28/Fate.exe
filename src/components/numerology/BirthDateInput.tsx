import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function toValue(year: number, month: number, day: number): string {
  return `${year}-${pad(month)}-${pad(day)}`
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

function parseValue(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null
  return { year, month, day }
}

function displayDate(value: string): string {
  const parts = parseValue(value)
  return parts ? `${parts.day} ${MONTHS[parts.month - 1]} ${parts.year}` : 'Select your date of birth'
}

export function BirthDateInput({
  value,
  error,
  onChange,
  onSubmit,
  onBack,
}: {
  value: string
  error?: string
  onChange: (value: string) => void
  onSubmit: () => void
  onBack: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const today = useMemo(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
  }, [])
  const selected = parseValue(value)
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(() =>
    selected
      ? { year: selected.year, month: selected.month }
      : { year: Math.max(1900, today.year - 25), month: today.month },
  )
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const fade = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } }

  useEffect(() => {
    if (!open) return
    const current = parseValue(value)
    if (current) setView({ year: current.year, month: current.month })
  }, [open, value])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const target =
      panelRef.current?.querySelector<HTMLButtonElement>('[data-selected="true"]') ??
      panelRef.current?.querySelector<HTMLButtonElement>('.dob-day:not(:disabled)')
    target?.focus()
  }, [open])

  const years = useMemo(
    () => Array.from({ length: today.year - 1899 }, (_, index) => today.year - index),
    [today.year],
  )

  function shiftMonth(delta: number) {
    setView((current) => {
      let month = current.month + delta
      let year = current.year
      if (month < 1) {
        month = 12
        year -= 1
      }
      if (month > 12) {
        month = 1
        year += 1
      }
      if (year < 1900 || year > today.year) return current
      if (year === today.year && month > today.month) return { year: today.year, month: today.month }
      return { year, month }
    })
  }

  function handleMonth(month: number) {
    setView((current) => ({
      year: current.year,
      month: current.year === today.year ? Math.min(month, today.month) : month,
    }))
  }

  function handleYear(year: number) {
    setView((current) => ({
      year,
      month: year === today.year ? Math.min(current.month, today.month) : current.month,
    }))
  }

  const firstDay = new Date(view.year, view.month - 1, 1).getDay()
  const totalDays = daysInMonth(view.year, view.month)
  const blanks = Array.from({ length: firstDay }, (_, index) => index)
  const days = Array.from({ length: totalDays }, (_, index) => index + 1)

  function isFuture(day: number): boolean {
    if (view.year !== today.year) return view.year > today.year
    if (view.month !== today.month) return view.month > today.month
    return day > today.day
  }

  function isSelected(day: number): boolean {
    return selected?.year === view.year && selected.month === view.month && selected.day === day
  }

  return (
    <motion.section className="numerology-scene" {...fade} exit={{ opacity: 0 }}>
      <p className="landing-kicker">Date of birth</p>
      <h1 className="numerology-heading">
        Let&apos;s begin with
        <br />
        your birth
      </h1>
      <p className="landing-copy">Every number has a story. Let&apos;s discover yours.</p>

      <div className="numerology-field" ref={rootRef}>
        <span id="dob-label">Date of birth</span>
        <button
          type="button"
          className={open ? 'dob-trigger is-open' : 'dob-trigger'}
          onClick={() => setOpen((current) => !current)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-labelledby="dob-label"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'dob-error' : undefined}
        >
          <span className={selected ? 'dob-value' : 'dob-value is-placeholder'}>{displayDate(value)}</span>
          <span className="dob-chevron" aria-hidden="true">
            ▾
          </span>
        </button>

        {open && (
          <div className="dob-panel" ref={panelRef} role="dialog" aria-label="Choose date of birth">
            <div className="dob-panel-head">
              <button
                type="button"
                className="dob-nav"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                disabled={view.year === 1900 && view.month === 1}
              >
                ‹
              </button>
              <div className="dob-selects">
                <select value={view.month} onChange={(event) => handleMonth(Number(event.target.value))} aria-label="Month">
                  {MONTHS.map((month, index) => (
                    <option
                      key={month}
                      value={index + 1}
                      disabled={view.year === today.year && index + 1 > today.month}
                    >
                      {month}
                    </option>
                  ))}
                </select>
                <select value={view.year} onChange={(event) => handleYear(Number(event.target.value))} aria-label="Year">
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                className="dob-nav"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                disabled={view.year === today.year && view.month === today.month}
              >
                ›
              </button>
            </div>

            <div className="dob-weekdays" aria-hidden="true">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="dob-days">
              {blanks.map((blank) => (
                <span key={`blank-${blank}`} aria-hidden="true" />
              ))}
              {days.map((day) => {
                const future = isFuture(day)
                const selectedDay = isSelected(day)
                const todayDay = view.year === today.year && view.month === today.month && day === today.day
                return (
                  <button
                    key={day}
                    type="button"
                    className={`dob-day${selectedDay ? ' is-selected' : ''}${todayDay ? ' is-today' : ''}`}
                    disabled={future}
                    data-selected={selectedDay}
                    aria-pressed={selectedDay}
                    aria-label={`${day} ${MONTHS[view.month - 1]} ${view.year}`}
                    onClick={() => {
                      onChange(toValue(view.year, view.month, day))
                      setOpen(false)
                    }}
                  >
                    {day}
                  </button>
                )
              })}
            </div>

            <div className="dob-panel-foot">
              <span>Choose a past date</span>
              {value && (
                <button
                  type="button"
                  className="dob-clear"
                  onClick={() => {
                    onChange('')
                    setOpen(false)
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p id="dob-error" className="numerology-error" role="status">
          {error}
        </p>
      )}

      <div className="numerology-actions">
        <button type="button" className="ritual" onClick={onSubmit}>
          Reveal my numbers
        </button>
        <button type="button" className="ritual ritual-quiet" onClick={onBack}>
          Back
        </button>
      </div>
      <p className="numerology-disclaimer">
        Calculated in your browser. Your date of birth is not stored or sent anywhere.
      </p>
    </motion.section>
  )
}
