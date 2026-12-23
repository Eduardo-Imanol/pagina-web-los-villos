'use client'

import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, MapPin, X } from 'lucide-react'

export type AgendaEvent = {
  date: string
  time: string
  place: string
  event: string
  status: 'available' | 'occupied'
  example?: boolean
}

const todayKey = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

const monthLabel = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric' })
const fullDate = new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export function AvailabilityCalendar({ events, isExample, loadError }: { events: AgendaEvent[]; isExample: boolean; loadError: boolean }) {
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [bookingHour, setBookingHour] = useState('20:00')
  const [today, setToday] = useState(todayKey)
  const visibleEvents = useMemo(() => events.filter((event) => event.date >= today), [events, today])

  useEffect(() => {
    const timer = window.setInterval(() => setToday(todayKey()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  const days = useMemo(() => {
    const firstWeekday = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
    const mondayOffset = (firstWeekday + 6) % 7
    const monthDays = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    return [...Array(mondayOffset).fill(null), ...Array.from({ length: monthDays }, (_, index) => index + 1)]
  }, [month])

  const selectedEvents = selectedDate ? visibleEvents.filter((event) => event.date === selectedDate) : []
  const dateIsPast = selectedDate !== null && selectedDate < today
  const onlyOccupied = selectedEvents.length > 0 && selectedEvents.every((event) => event.status === 'occupied')
  const firstAvailable = selectedEvents.find((event) => event.status === 'available')
  const canBook = !dateIsPast && !onlyOccupied

  function openDate(date: string) {
    if (date < today) return
    const dayEvents = visibleEvents.filter((event) => event.date === date)
    setSelectedDate(date)
    setBookingHour(dayEvents.find((event) => event.status === 'available')?.time || '20:00')
  }

  function reserve() {
    if (!selectedDate || !canBook || !/^([01]\d|2[0-3]):[0-5]\d$/.test(bookingHour)) return
    const message = `Hola Los Villos, quiero reservar el día: ${selectedDate} a las: ${bookingHour}`
    window.open(`https://wa.me/5212411616366?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="calendar-wrap">
      <div className="calendar-toolbar">
        <div className="calendar-month"><CalendarDays size={18} /><h3>{monthLabel.format(month)}</h3></div>
        <div className="calendar-arrows">
          <button type="button" aria-label="Mes anterior" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Mes siguiente" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div className="calendar-grid" role="grid" aria-label={`Calendario de ${monthLabel.format(month)}`}>
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => <div className="calendar-weekday" role="columnheader" key={day}>{day}</div>)}
        {days.map((day, index) => {
          if (day === null) return <div className="calendar-day calendar-empty" role="gridcell" key={`empty-${index}`} aria-hidden="true" />
          const date = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const dayEvents = visibleEvents.filter((event) => event.date === date)
          const occupied = dayEvents.length > 0 && dayEvents.every((event) => event.status === 'occupied')
          const past = date < today
          const active = selectedDate === date
          return <button type="button" role="gridcell" key={date} className={`calendar-day${past ? ' is-past' : ''}${occupied ? ' is-occupied' : ''}${active ? ' is-selected' : ''}${dayEvents.length ? ' has-events' : ''}`} disabled={past} aria-label={`${day} ${monthLabel.format(month)}${occupied ? ', ocupado' : dayEvents.length ? ', con eventos' : ', disponible'}`} aria-pressed={active} onClick={() => openDate(date)}><span>{day}</span>{dayEvents.length > 0 && <i className="calendar-dot" aria-hidden="true" />}</button>
        })}
      </div>
      <div className="calendar-legend"><span><i className="legend-free" />Disponible</span><span><i className="legend-booked" />Con evento</span><span><i className="legend-past" />Fecha pasada</span></div>
      <p className="example-note"><span className="calendar-note-icon">i</span>{loadError ? 'No se pudo leer la hoja. Revisa que esté publicada como CSV y que la URL sea correcta.' : isExample ? 'Agenda de ejemplo. Conecta una hoja publicada como CSV para mostrar tus fechas.' : 'La agenda se actualiza desde la hoja publicada.'}</p>

      {selectedDate && <div className="booking-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedDate(null) }}>
        <section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className="booking-close" type="button" aria-label="Cerrar" onClick={() => setSelectedDate(null)}><X size={19} /></button>
          <p className="kicker">{dateIsPast ? 'FECHA NO DISPONIBLE' : onlyOccupied ? 'FECHA OCUPADA' : 'AGENDA LOS VILLOS'}</p>
          <h3 id="booking-title">{fullDate.format(new Date(`${selectedDate}T12:00:00`))}</h3>
          {selectedEvents.length > 0 ? <div className="booking-events">{selectedEvents.map((event, index) => <article className="booking-event" key={`${event.time}-${index}`}><div className="booking-event-head"><span className={`date-status date-status-${event.status}`}>{event.status === 'available' ? 'Disponible' : 'Ocupado'}</span>{event.example && <small>Ejemplo</small>}</div><strong><MapPin size={15} />{event.place || 'Lugar por confirmar'}</strong><span><Clock3 size={14} />{event.time}</span><small>{event.event || 'Evento'}</small></article>)}</div> : <p className="booking-free-copy">Este día está libre. Elige la hora que prefieras y consulta disponibilidad por WhatsApp.</p>}
          {canBook && <div className="booking-form"><label htmlFor="booking-hour">Hora</label><input id="booking-hour" type="time" value={bookingHour} onChange={(event) => setBookingHour(event.target.value)} /><button className="button-gold booking-submit" type="button" onClick={reserve}>Reservar por WhatsApp <ChevronRight size={17} /></button></div>}
          {onlyOccupied && <p className="booking-occupied-copy">Esta fecha ya está ocupada y no se puede reservar.</p>}
        </section>
      </div>}
    </div>
  )
}
