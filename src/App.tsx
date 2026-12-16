import { useEffect, useState } from 'react'
import {
  AudioLines, BookOpen, ChartNoAxesColumnIncreasing, House, Library,
  ListMusic, Music2, Play, Settings, Sparkles, Users,
  GraduationCap, ChevronRight, Flame, Trophy, Clock3, Headphones,
  CircleHelp, Bell, Menu, X
} from 'lucide-react'

type Section = 'Start' | 'Muzyka' | 'Nauka' | 'Postępy' | 'Rodzina' | 'Ustawienia'

const navItems: { label: Section; icon: typeof House }[] = [
  { label: 'Start', icon: House },
  { label: 'Muzyka', icon: Music2 },
  { label: 'Nauka', icon: BookOpen },
  { label: 'Postępy', icon: ChartNoAxesColumnIncreasing },
  { label: 'Rodzina', icon: Users },
  { label: 'Ustawienia', icon: Settings },
]

const lessons = [
  { title: 'Blinding Lights', artist: 'The Weeknd', level: 'A2', color: 'pink', tag: 'Uzupełnianie tekstu', time: '8 min' },
  { title: 'As It Was', artist: 'Harry Styles', level: 'B1', color: 'blue', tag: 'Słownictwo', time: '10 min' },
  { title: 'Flowers', artist: 'Miley Cyrus', level: 'A2', color: 'orange', tag: 'Słuchanie', time: '7 min' },
]

function App() {
  const [section, setSection] = useState<Section>('Start')
  const [teacherMode, setTeacherMode] = useState(localStorage.getItem('role') === 'teacher')
  const [legacyHtml, setLegacyHtml] = useState('')
  useEffect(() => { fetch('https://raw.githubusercontent.com/vattier96-tech/Singlish/5110ab5a524bc30a1b4e693640c0b36c82dda0c6/index.html').then(r => { if (!r.ok) throw new Error('Nie udało się pobrać zachowanego modułu lekcji.'); return r.text() }).then(html => setLegacyHtml(html.replace('</style>', '.wrap{max-width:100%;padding:14px 0}.logo{display:none}header{justify-content:flex-end;margin-bottom:10px}</style>'))).catch(e => setLegacyHtml('<div style="padding:20px;color:#ffd9e2">' + e.message + '</div>')) }, [])
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><AudioLines size={23} strokeWidth={2.5} /></div>
          <div><strong>singlish<span>.</span></strong><small>ENGLISH THROUGH MUSIC</small></div>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Zamknij menu"><X /></button>
        </div>
        <div className="profile-card">
          <div className="avatar">K</div>
          <div className="profile-copy"><strong>Moja nauka</strong><small>Profil główny</small></div>
          <span className="online-dot" />
        </div>
        <p className="nav-caption">MENU GŁÓWNE</p>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${section === label ? 'active' : ''}`} onClick={() => { setSection(label); setMobileOpen(false) }}>
              <Icon size={19} /><span>{label}</span>{label === 'Rodzina' && <span className="nav-count">1</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="streak-card">
            <div className="streak-icon"><Flame size={19} /></div>
            <div><strong>Twój rytm nauki</strong><small>Zacznij budować serię!</small></div>
          </div>
          <div className="sidebar-footer"><CircleHelp size={16} /> Centrum pomocy <span>v0.1</span></div>
        </div>
      </aside>

      {mobileOpen && <button className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Zamknij menu" />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Otwórz menu"><Menu /></button>
          <div className="breadcrumb">Twoja przestrzeń <ChevronRight size={15} /> <strong>{section}</strong></div>
          <div className="top-actions">
            <button className="teacher-switch" onClick={() => { const next = !teacherMode; const pin = window.prompt(next ? 'Podaj PIN nauczyciela:' : 'Podaj PIN ucznia:'); if (pin !== '1998') { if (pin !== null) window.alert('Nieprawidłowy PIN.'); return }; localStorage.setItem('role', next ? 'teacher' : 'student'); setTeacherMode(next) }}>
              <span className={`switch-track ${teacherMode ? 'on' : ''}`}><span /></span>
              <GraduationCap size={17} /> <span>{teacherMode ? 'Tryb nauczyciela' : 'Tryb ucznia'}</span>
            </button>
            <button className="icon-button notification" aria-label="Powiadomienia"><Bell size={19} /><i /></button>
            <div className="top-avatar">K</div>
          </div>
        </header>

        <div className="content">
          {section === 'Start' ? (
            <>
              <section className="welcome-row">
                <div>
                  <p className="eyebrow"><Sparkles size={14} /> YOUR DAILY MIX</p>
                  <h1>Angielski brzmi<br /><span>lepiej z muzyką.</span></h1>
                  <p className="welcome-sub">Każda piosenka to nowa okazja, żeby nauczyć się czegoś więcej.</p>
                  <button className="primary-button" onClick={() => setSection('Muzyka')}><Play size={17} fill="currentColor" /> Odkrywaj piosenki</button>
                </div>
                <div className="hero-art" aria-label="Ilustracja muzyczna">
                  <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                  <div className="disc"><div className="disc-center"><AudioLines size={35} /></div></div>
                  <div className="floating-note note-one">♪</div><div className="floating-note note-two">♫</div>
                  <div className="equalizer"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="hero-label"><span className="live-dot" /> LEARN IN YOUR RHYTHM</div>
                </div>
              </section>

              <section className="stats-grid">
                <div className="stat-card"><div className="stat-icon purple"><Trophy size={19} /></div><div><small>Zdobyte punkty</small><strong>0 <em>XP</em></strong></div><span className="stat-note">Twoja przygoda startuje</span></div>
                <div className="stat-card"><div className="stat-icon coral"><Flame size={19} /></div><div><small>Seria dni</small><strong>0 <em>dni</em></strong></div><span className="stat-note">Wróć jutro po więcej</span></div>
                <div className="stat-card"><div className="stat-icon mint"><Headphones size={19} /></div><div><small>Przerobione piosenki</small><strong>0</strong></div><span className="stat-note">Czeka na Ciebie muzyka</span></div>
                <div className="stat-card"><div className="stat-icon yellow"><Clock3 size={19} /></div><div><small>Czas nauki</small><strong>0 <em>min</em></strong></div><span className="stat-note">Każda minuta ma znaczenie</span></div>
              </section>

              <section className="section-heading">
                <div><p className="eyebrow">PICK UP THE BEAT</p><h2>Wskocz w naukę</h2><p>Wybierz krótką lekcję i ucz się w swoim tempie.</p></div>
                <button className="text-button" onClick={() => setSection('Muzyka')}>Zobacz wszystkie <ChevronRight size={16} /></button>
              </section>

              <section className="lesson-grid">
                {lessons.map((lesson, index) => (
                  <article className="lesson-card" key={lesson.title}>
                    <div className={`cover cover-${lesson.color}`}><span className="cover-index">0{index + 1}</span><div className="cover-glyph">{index === 0 ? '✳' : index === 1 ? '◒' : '✿'}</div><span className="cover-word">SING<span>LISH</span></span><button className="cover-play" onClick={() => setSection('Nauka')} aria-label={`Rozpocznij ${lesson.title}`}><Play size={17} fill="currentColor" /></button></div>
                    <div className="lesson-info"><div className="lesson-meta"><span>{lesson.tag}</span><b>{lesson.level}</b></div><h3>{lesson.title}</h3><p>{lesson.artist}</p><div className="lesson-bottom"><span><Clock3 size={14} /> {lesson.time}</span><button onClick={() => setSection('Nauka')}>Rozpocznij <ChevronRight size={15} /></button></div></div>
                  </article>
                ))}
              </section>

              <section className="bottom-banner">
                <div className="banner-icon"><Library size={23} /></div>
                <div><strong>Twoja muzyczna biblioteka czeka</strong><p>Wybieraj utwory, odkrywaj słowa i buduj własny słownik.</p></div>
                <button className="outline-button" onClick={() => setSection('Muzyka')}>Przejdź do biblioteki <ChevronRight size={16} /></button>
              </section>
            </>
          ) : (
            <section className="legacy-workspace">
              <div className="legacy-heading">
                <div><p className="eyebrow">SINGLISH / {section.toUpperCase()}</p><h1>{section}</h1><p>Twoje prawdziwe utwory, ćwiczenia i narzędzia nauczyciela — zachowane z poprzedniej wersji.</p></div>
              </div>
              {legacyHtml ? <iframe key={section + '-' + teacherMode} title="Singlish — lekcje i panel nauczyciela" srcDoc={legacyHtml} /> : <div className="legacy-loading">Ładowanie zachowanego modułu Singlish…</div>}
            </section>
          )}
          <footer className="page-footer"><span>© 2026 Singlish</span><span>Made to learn differently <span className="footer-heart">♥</span></span></footer>
        </div>
      </main>
    </div>
  )
}

export default App
