'use client'

import { FormEvent, useState } from 'react'
import { ArrowLeft, CalendarDays, Check, Music2, Send } from 'lucide-react'

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwXQLSnz1ZUgLhVCfrrxua1tjGDnYWPYjmvvozqu0rh_SS2zNm4W5CKjYDLFa7_rpjS/exec'

type EventForm = { date: string; time: string; place: string; event: string; status: 'Disponible' | 'Ocupado' }
const placeOptions = ['Teatro del Centro', 'Salón La Arboleda', 'Parroquia San José', 'Otro']
const eventTypeOptions = ['Solista', 'Dueto', 'Coro religioso', 'Misas', 'Rosarios', 'Levantadas de Cruz', 'Serenatas', 'Música versátil', 'Otro']
const emptyForm: EventForm = { date: '', time: '', place: 'Otro', event: 'Otro', status: 'Ocupado' }

export function AgendaAdmin() {
  const [password, setPassword] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [notice, setNotice] = useState('')
  const [noticeIsError, setNoticeIsError] = useState(false)
  const [sending, setSending] = useState(false)

  async function saveEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    setNoticeIsError(false)
    setSending(true)
    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          Fecha: form.date,
          Hora: form.time,
          Lugar: form.place,
          Evento: form.event,
          Estado: form.status,
          password,
        }),
      })
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null
      if (!response.ok || !result?.ok) {
        setNoticeIsError(true)
        setNotice(
          result?.error === 'Contraseña incorrecta'
            ? 'Contraseña incorrecta. No se guardó el evento; verifica la contraseña e inténtalo de nuevo.'
            : result?.error
              ? `No se guardó el evento: ${result.error}`
              : 'No se guardó el evento. El servidor no confirmó el guardado; inténtalo de nuevo.',
        )
        return
      }
      setNotice('Evento guardado correctamente en la hoja de Google.')
      setForm(emptyForm)
      setPassword('')
    } catch {
      setNoticeIsError(true)
      setNotice('No se pudo enviar ni confirmar el guardado. Comprueba la URL del Apps Script y revisa la hoja antes de reintentar para evitar duplicados.')
    } finally {
      setSending(false)
    }
  }

  return <main className="admin-shell">
    <header className="admin-topbar"><a href="/" className="admin-brand"><span className="admin-brand-mark"><Music2 size={17} /></span><span><strong>Los Villos</strong><small>AGENDA PRIVADA</small></span></a><a className="admin-back" href="/"><ArrowLeft size={15} /> Volver al sitio</a></header>
    <section className="admin-content">
      <p className="admin-kicker"><span /> ADMINISTRACIÓN DE EVENTOS</p>
      <article className="admin-card">
        <div className="admin-heading"><span className="admin-icon"><CalendarDays size={20} /></span><div><p className="admin-overline">AGENDA LOS VILLOS</p><h1>Agregar nuevo evento</h1></div></div>
        <p className="admin-description">Completa los datos y guarda el evento en la hoja de agenda. La contraseña se verifica en el servidor al guardar.</p>
        <form className="admin-form admin-event-form" onSubmit={saveEvent}>
          <div className="admin-field admin-field-wide"><label htmlFor="event-password">Contraseña</label><input id="event-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></div>
          <div className="admin-field"><label htmlFor="event-date">Fecha</label><input id="event-date" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required /></div>
          <div className="admin-field"><label htmlFor="event-time">Hora</label><input id="event-time" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required /></div>
          <div className="admin-field admin-field-wide"><label htmlFor="event-place">Lugar</label><select id="event-place" value={form.place} onChange={(event) => setForm({ ...form, place: event.target.value })}>{placeOptions.map((place) => <option key={place} value={place}>{place}</option>)}</select></div>
          <div className="admin-field admin-field-wide"><label htmlFor="event-name">Tipo de evento</label><select id="event-name" value={form.event} onChange={(event) => setForm({ ...form, event: event.target.value })}>{eventTypeOptions.map((eventType) => <option key={eventType} value={eventType}>{eventType}</option>)}</select></div>
          <div className="admin-field admin-field-wide"><label htmlFor="event-status">Estado</label><select id="event-status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as EventForm['status'] })}><option>Disponible</option><option>Ocupado</option></select></div>
          {notice && (noticeIsError ? <p className="admin-error admin-field-wide" role="alert">{notice}</p> : <p className="admin-notice" role="status"><Check size={16} />{notice}</p>)}
          <button className="admin-submit admin-field-wide" type="submit" disabled={sending}><Send size={16} />{sending ? 'Enviando…' : 'Guardar evento'}</button>
        </form>
        <p className="admin-private-note">Este panel no muestra ni comparte los datos de la hoja.</p>
      </article>
    </section>
    <footer className="admin-footer">LOS VILLOS <span>·</span> AGENDA DE EVENTOS</footer>
  </main>
}
