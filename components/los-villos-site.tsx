'use client'

import { useEffect, useState } from 'react'
import { AvailabilityCalendar, type AgendaEvent } from '@/components/availability-calendar'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Headphones,
  Menu,
  Mic2,
  Moon,
  Music2,
  Pause,
  Play,
  Sparkles,
  Sun,
  Volume2,
  X,
} from 'lucide-react'

const services = [
  { title: 'Solista', copy: 'Una voz, un momento que se queda.', mark: '01' },
  { title: 'Dueto', copy: 'Armonías cercanas para celebrar.', mark: '02' },
  { title: 'Coro religioso', copy: 'Voces que acompañan tu ceremonia.', mark: '03' },
  { title: 'Misas', copy: 'Música en vivo para una ceremonia especial.', mark: '04' },
  { title: 'Rosarios', copy: 'Un acompañamiento lleno de respeto.', mark: '05' },
  { title: 'Levantadas de Cruz', copy: 'Tradición y música para honrar.', mark: '06' },
  { title: 'Serenatas', copy: 'Dedica una canción, crea un recuerdo.', mark: '07' },
  { title: 'Música versátil', copy: 'Ritmo para cada generación y ocasión.', mark: '08' },
]

const songs = ['Serenata romántica · Ejemplo', 'Ave María · Ejemplo', 'Cruz levantada · Ejemplo']

const whatsappUrl = 'https://wa.me/522411616366'
const bandPhoto = '/images/los-villos-live-example.png'

export function LosVillosSite({ agenda }: { agenda: { events: AgendaEvent[]; isExample: boolean; loadError: boolean } }) {
  const [playing, setPlaying] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeOverride, setThemeOverride] = useState<'light' | 'dark' | null>(null)
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      const nextTheme = themeOverride ?? (preference.matches ? 'dark' : 'light')
      setResolvedTheme(nextTheme)
      if (themeOverride) document.documentElement.dataset.theme = themeOverride
      else delete document.documentElement.dataset.theme
    }

    applyTheme()
    if (themeOverride) return
    preference.addEventListener('change', applyTheme)
    return () => preference.removeEventListener('change', applyTheme)
  }, [themeOverride])

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand-lockup" href="#inicio" aria-label="Los Villos, inicio">
          <span className="brand-mark"><AudioMark /></span>
          <span className="brand-copy">
            <span className="brand-name-small">Los Villos</span>
            <span className="brand-caption">GRUPO MUSICAL VERSÁTIL</span>
          </span>
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          <a href="#fechas" onClick={() => setMenuOpen(false)}>Fechas</a>
          <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a>
          <a href="#musica" onClick={() => setMenuOpen(false)}>Música</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
          <button
            className="theme-menu-item"
            type="button"
            onClick={() => setThemeOverride(resolvedTheme === 'dark' ? 'light' : 'dark')}
            aria-label={`Cambiar a modo ${resolvedTheme === 'dark' ? 'claro' : 'oscuro'}`}
            title={`Cambiar a modo ${resolvedTheme === 'dark' ? 'claro' : 'oscuro'}`}
          >
            {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            <span>{resolvedTheme === 'dark' ? 'Modo claro' : 'Modo oscuro'}</span>
          </button>
        </nav>
        <a className="top-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Reserva tu fecha <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" role="img" aria-label="Propuesta visual de Los Villos en concierto" style={{ backgroundImage: `url(${bandPhoto})` }} />
        <div className="hero-scrim" />
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-line" /> GRUPO MUSICAL VERSÁTIL <span className="eyebrow-line" /></span>
          <h1><span className="hero-script">Los</span><span className="hero-title">Villos</span></h1>
          <p className="hero-tagline">Música que acompaña<br className="mobile-break" /> tus momentos más importantes.</p>
          <div className="hero-actions">
            <a className="button-gold" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="button-icon"><MessageIcon /></span> Aparta tu fecha <ArrowUpRight size={17} /></a>
            <a className="button-quiet" href="#musica"><CirclePlay size={18} /> Escuchar música</a>
          </div>
          <a className="facebook-link hero-facebook-link" href="https://www.facebook.com/share/1FscLuk4VV" target="_blank" rel="noopener noreferrer" aria-label="Visita a Grupo Versátil Los Villos en Facebook">
            <span className="facebook-mark" aria-hidden="true">f</span>
            <span>SÍGUENOS EN FACEBOOK · GRUPO LOS VILLOS</span>
            <ArrowUpRight size={16} />
          </a>
          <div className="hero-note"><Sparkles size={14} /> EVENTOS · SERENATAS · CEREMONIAS</div>
        </div>
        <a className="scroll-cue" href="#fechas"><span>DESCUBRE MÁS</span><ArrowDown size={16} /></a>
        <div className="hero-index"><span>01</span><i /> LOS VILLOS · EN VIVO</div>
      </section>

      <div className="gold-rule" />

      <section className="services-section" id="servicios">
        <div className="section-wrap">
          <div className="section-heading services-heading">
            <div><p className="kicker">UN ACOMPAÑAMIENTO A TU MEDIDA</p><h2>El momento pide<br /><em>su propia música.</em></h2></div>
            <p className="section-aside">De una ceremonia íntima<br />a una pista llena de vida.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-item" key={service.title}>
                <span className="service-number">{service.mark}</span>
                <span className="service-icon"><Music2 size={20} strokeWidth={1.4} /></span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <ArrowUpRight className="service-arrow" size={16} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="live-section section-wrap" aria-labelledby="live-heading">
        <div className="video-heading"><div><p className="kicker">EN EL ESCENARIO</p><h3 id="live-heading">Momentos en <em>vivo.</em></h3></div><span className="demo-label"><span /> VIDEOS DE EJEMPLO</span></div>
        <div className="video-grid">
          <a className="video-tile" href={whatsappUrl} target="_blank" rel="noreferrer"><div className="video-image video-one" style={{ backgroundImage: `url(${bandPhoto})` }}><span className="video-play"><Play size={18} fill="currentColor" /></span><span className="video-duration">03:42</span></div><span className="video-meta"><span><strong>Serenata al atardecer</strong><small>Presentación · Ejemplo</small></span><ArrowUpRight size={16} /></span></a>
          <a className="video-tile" href={whatsappUrl} target="_blank" rel="noreferrer"><div className="video-image video-two" style={{ backgroundImage: `url(${bandPhoto})` }}><span className="video-play"><Play size={18} fill="currentColor" /></span><span className="video-duration">05:10</span></div><span className="video-meta"><span><strong>Música para celebrar</strong><small>Evento social · Ejemplo</small></span><ArrowUpRight size={16} /></span></a>
        </div>
      </section>

      <section className="music-section section-wrap" id="musica">
        <div className="section-heading">
          <div><p className="kicker">UNA MUESTRA DE NUESTRO SONIDO</p><h2>Que hable la <em>música.</em></h2></div>
          <span className="demo-label"><span /> MATERIAL DE EJEMPLO</span>
        </div>
        <div className="music-layout">
          <div className="music-cover" style={{ backgroundImage: `linear-gradient(180deg, transparent, rgba(8,7,12,.92)), url(${bandPhoto})` }}>
            <span className="cover-stamp"><AudioMark /></span>
            <span className="cover-label">LOS VILLOS · DEMO</span>
            <strong>Una canción,<br /><em>un recuerdo.</em></strong>
            <span className="cover-bottom"><span>SELECCIÓN DE EJEMPLO</span><span>2024 — 2025</span></span>
          </div>
          <div className="player-panel">
            <div className="player-title"><span className="player-icon"><Headphones size={20} /></span><div><strong>{songs[0]}</strong><small>Los Villos · Canción de ejemplo</small></div><button className="volume-button" aria-label="Volumen"><Volume2 size={17} /></button></div>
            <div className="track-progress"><span className={playing ? 'progress-fill is-playing' : 'progress-fill'} /></div>
            <div className="track-time"><span>0:42</span><span>3:45</span></div>
            <div className="player-controls"><button aria-label="Canción anterior"><ChevronLeft size={21} /><ChevronLeft className="double-chevron" size={21} /></button><button className="play-button" aria-label={playing ? 'Pausar canción' : 'Reproducir canción'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button><button aria-label="Siguiente canción"><ChevronRight size={21} /><ChevronRight className="double-chevron" size={21} /></button></div>
            <div className="song-list">{songs.map((song, i) => <button className={i === 0 ? 'song-row song-active' : 'song-row'} key={song} onClick={() => setPlaying(true)}><span className="song-play">{i === 0 && playing ? <Pause size={13} /> : <Play size={13} />}</span><span>{song}</span><span className="song-duration">0{i + 3}:2{i}</span></button>)}</div>
            <p className="player-disclaimer">Interfaz de muestra. Agrega tus grabaciones reales para activar el reproductor.</p>
          </div>
        </div>
      </section>

      <section className="choir-section">
        <div className="choir-image" style={{ backgroundImage: `url(${bandPhoto})` }} role="img" aria-label="Los Villos interpretando música en vivo" />
        <div className="choir-content"><p className="kicker">VOCES PARA MOMENTOS ESPECIALES</p><span className="choir-icon"><Mic2 size={21} strokeWidth={1.4} /></span><h2>Un coro que acompaña<br /><em>con el corazón.</em></h2><p>Voces y música en vivo para ceremonias llenas de significado. Un acompañamiento cercano, preparado para honrar cada momento.</p><span className="choir-footnote">DESCRIPCIÓN DE EJEMPLO · PERSONALIZABLE</span></div>
      </section>

      <section className="dates-section section-wrap" id="fechas">
        <div className="section-heading">
          <div><p className="kicker">¿QUIERES RESERVAR?</p><h2>Haz de tu evento<br /><em>un momento inolvidable con buena música.</em></h2></div>
          <p className="section-aside">¡Aparta el tuyo! Tu evento merece la mejor música. Ellos ya lo hicieron:</p>
        </div>
        <AvailabilityCalendar events={agenda.events} isExample={agenda.isExample} loadError={agenda.loadError} />
      </section>

      <footer className="contact-section" id="contacto">
        <div className="footer-inner">
          <p className="kicker">NOS ENCANTARÁ SER PARTE</p>
          <h2>Tu momento merece<br /><em>una gran canción.</em></h2>
          <a className="button-gold footer-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageIcon /> Aparta tu fecha <ArrowUpRight size={17} /></a>
          <div className="contact-details"><a href="tel:+522411616366">+52 241 161 6366</a><span className="contact-divider" /><a href="tel:+522461005409">+52 246 100 5409</a></div>
          <a className="facebook-link" href="https://www.facebook.com/share/1FscLuk4VV" target="_blank" rel="noopener noreferrer" aria-label="Visita a Grupo Versátil Los Villos en Facebook"><span className="facebook-mark" aria-hidden="true">f</span><span>SÍGUENOS EN FACEBOOK · GRUPO LOS VILLOS</span><ArrowUpRight size={16} /></a>
          <div className="footer-bottom"><a className="footer-logo" href="#inicio"><span className="hero-script">Los</span> <span>Villos</span></a><span>MÚSICA QUE ACOMPAÑA TUS MOMENTOS MÁS IMPORTANTES</span><a href="#inicio" aria-label="Volver al inicio"><ArrowUpRight size={16} /></a></div>
        </div>
      </footer>
    </main>
  )
}

function AudioMark() {
  return <span className="audio-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
}

function MessageIcon() {
  return <span className="message-icon" aria-hidden="true">◉</span>
}
