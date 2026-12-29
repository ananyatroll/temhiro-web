import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { GetApp } from './download'
import { Calculator, Graph, Streak, Timer } from './tools'

const TELEGRAM = 'https://t.me/temhiroapp_official'
const LAB = 'https://www.instagram.com/bayablelabs'
const MAKER = 'https://ananyabayable.tech'

// The pages that take turns in the first section, in the order a student meets them
const pages = [
  { shot: 'welcome', name: 'Welcome' },
  { shot: 'choose-dark', name: 'Packages' },
  { shot: 'home-en', name: 'Home' },
  { shot: 'subject', name: 'A subject' },
  { shot: 'exam-start', name: 'Exam' },
  { shot: 'streak', name: 'Streak' },
]

const packages = [
  { shot: 'home-en', name: 'ESSLCE prep (EUEE)', text: 'For the Ethiopian Secondary School Leaving Certificate Examination. Grade 9 to 12 notes, flashcards and government books for every subject, with practice questions.' },
  { shot: 'exam-uat', name: 'UAT practice', text: 'Practice questions for the AAU, AASTU and ASTU admission tests: verbal, math and logic.' },
  { shot: 'exam-remedial', name: 'Remedial', text: 'The Ministry of Education program for students whose ESSLCE result is below the passing mark. Notes, flashcards and practice questions for natural and social science.' },
  { shot: 'exam-freshman', name: 'Freshman', text: 'Chapter notes, flashcards and course modules for your first-year courses.' },
  { shot: 'exam-dept', name: 'University department', text: 'Choose from 15 departments, then your year and semester, and only the courses you need. Lessons are still being added.' },
  { shot: 'exam-exit', name: 'Exit exam prep', text: 'Practice for the national exit exam of your own department, for 15 departments, course by course.' },
]

const languages = [
  { id: 'en', name: 'English', hello: 'Hi' },
  { id: 'am', name: 'አማርኛ', hello: 'ሰላም' },
  { id: 'om', name: 'Afaan Oromoo', hello: 'Akkam' },
  { id: 'ti', name: 'ትግርኛ', hello: 'ሰላም' },
  { id: 'so', name: 'Soomaali', hello: 'Asc' },
]

const steps = [
  { title: 'Get the app', text: 'Download temhiro.apk, open it and tap Install. It is one small file for your Android phone.' },
  { title: 'Pick your exam', text: 'Tell the app what you study and choose your language.' },
  { title: 'Try it for 3 days', text: 'The free trial opens some subjects. Buy the package only if it helps you.' },
]

const questions = [
  { q: 'Does it work without internet?', a: 'Yes. Notes, flashcards and practice questions are inside the app. You download a government book once, then you can read it offline.' },
  { q: 'Can I open my own files in the app?', a: 'Yes. The app opens PDF, Word, PowerPoint, Excel and text files from your phone. Files with a password do not open.' },
  { q: 'Can I scan papers with the app?', a: 'Yes. Point the camera at a page or an ID card and the app makes a clean PDF. Scans stay on your phone until you send them.' },
  { q: 'What happens after the 3 free days?', a: 'The lessons lock until you buy the package. Your saved pages and scores stay.' },
  { q: 'How do I pay?', a: 'Choose a package in the app and pay. Then send your payment SMS to our Telegram bot. After we check it, the bot sends you a code that opens your package.' },
  { q: 'Is there an iPhone version?', a: 'Not yet. Temhiro works on Android 7 and newer.' },
  { q: 'How do I get the newest version?', a: 'Download the app here again and install it over the old one. The download here is version 4.6, and your progress stays.' },
]

/** Goes to the next picture again and again, but only while the student can see it. */
function useTurns(box: RefObject<HTMLElement>, isOn: boolean, seconds: number, shown: unknown, next: () => void) {
  const latest = useRef(next)
  latest.current = next
  useEffect(() => {
    if (!isOn || !box.current) return
    let isSeen = false
    const watch = new IntersectionObserver(([entry]) => { isSeen = entry.isIntersecting }, { threshold: 0.25 })
    watch.observe(box.current)
    const tick = setInterval(() => { if (isSeen && !document.hidden) latest.current() }, seconds * 1000)
    return () => { watch.disconnect(); clearInterval(tick) }
    // A tap changes [shown], so the clock starts again and the next turn does not come too soon
  }, [box, isOn, seconds, shown])
}

/** The phones change places by themselves. A tap, a swipe or a dot does it too, and the button stops it.
    With animations turned off on the phone the pages still change, but nothing slides (see index.css). */
function Showcase() {
  const [front, setFront] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const box = useRef<HTMLDivElement>(null)
  const start = useRef<number | null>(null)
  const swiped = useRef(false)
  const last = pages.length - 1
  const turn = (by: number) => setFront((f) => (f + by + pages.length) % pages.length)
  useTurns(box, isPlaying, 3, front, () => turn(1))

  return (
    <div className="showcase" ref={box} role="group" aria-label="Pages of the app">
      <div className="fan"
        onPointerDown={(e) => { start.current = e.clientX; swiped.current = false }}
        onPointerUp={(e) => {
          const moved = e.clientX - (start.current ?? e.clientX)
          start.current = null
          if (Math.abs(moved) > 36) { swiped.current = true; turn(moved < 0 ? 1 : -1) }
        }}>
        {pages.map((p, i) => {
          const place = (i - front + pages.length) % pages.length
          const where = place === 0 ? 'front' : place === 1 ? 'right' : place === last ? 'left' : 'away'
          return (
            <button key={p.shot} className={`phone ${where}`} tabIndex={-1} aria-hidden={place !== 0} onClick={() => { if (!swiped.current) place === last ? turn(-1) : turn(1) }}>
              <img src={`/img/${p.shot}.webp`} alt={`${p.name} page of the app`} width={600} height={1347} draggable={false} decoding="async" fetchPriority={i === 0 ? 'high' : 'low'} />
            </button>
          )
        })}
      </div>
      <div className="player">
        <button className="play" aria-label={isPlaying ? 'Stop the pages' : 'Play the pages'} onClick={() => setIsPlaying(!isPlaying)}><i className={isPlaying ? 'pause' : 'go'} /></button>
        {pages.map((p, i) => <button key={p.shot} className="dot" aria-label={p.name} aria-pressed={i === front} onClick={() => setFront(i)}>{i === front && <span>{p.name}</span>}</button>)}
      </div>
    </div>
  )
}

/** All pictures stay on top of each other, so a tap shows the next one at once. */
function Stack({ shots, shown, alt, className = '' }: { shots: string[]; shown: string; alt: string; className?: string }) {
  return (
    <div className={`phone stack ${className}`}>
      {shots.map((s) => <img key={s} src={`/img/${s}.webp`} alt={s === shown ? alt : ''} aria-hidden={s !== shown} className={s === shown ? 'on' : ''} width={600} height={1347} loading="lazy" decoding="async" />)}
    </div>
  )
}

function Packages() {
  const [chosen, choose] = useState(packages[0])
  const [isTouched, setIsTouched] = useState(false) // what the student chose stays
  const box = useRef<HTMLElement>(null)
  useTurns(box, !isTouched, 4, chosen, () => choose((now) => packages[(packages.indexOf(now) + 1) % packages.length]))
  return (
    <section className="packages" id="packages" ref={box}>
      <div className="wrap split">
        <div>
          <h2>Pick your exam</h2>
          <p className="lead">Tap yours to see its page in the app.</p>
          <ul>
            {packages.map((p) => {
              const isOpen = p === chosen
              return (
                <li key={p.name} className={isOpen ? 'open' : ''}>
                  <button aria-expanded={isOpen} onClick={() => { choose(p); setIsTouched(true) }}>{p.name}</button>
                  <div className="more"><div>
                    <p>{p.text}</p>
                    <div className="phone inline"><img src={`/img/${p.shot}.webp`} alt={`The ${p.name} page`} width={600} height={1347} loading="lazy" /></div>
                  </div></div>
                </li>
              )
            })}
          </ul>
        </div>
        <Stack className="beside" shots={packages.map((p) => p.shot)} shown={chosen.shot} alt={`The ${chosen.name} page in the app`} />
      </div>
    </section>
  )
}

function Languages() {
  const [chosen, choose] = useState('en')
  const [isTouched, setIsTouched] = useState(false)
  const box = useRef<HTMLElement>(null)
  useTurns(box, !isTouched, 3, chosen, () => choose((now) => languages[(languages.findIndex((l) => l.id === now) + 1) % languages.length].id))
  return (
    <section className="languages" id="languages" ref={box}>
      <div className="wrap split">
        <div>
          <h2>It speaks your language</h2>
          <p className="lead">Tap one and see the app change.</p>
          <div className="choices" role="group" aria-label="App language">
            {languages.map((l) => (
              <button key={l.id} aria-pressed={chosen === l.id} onClick={() => { choose(l.id); setIsTouched(true) }}>
                <span>{l.hello}</span>
                <small>{l.name}</small>
              </button>
            ))}
          </div>
        </div>
        <Stack shots={languages.map((l) => `home-${l.id}`)} shown={`home-${chosen}`} alt="The home page of the app in this language" />
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header>
        <div className="wrap">
          <a className="brand" href="#top"><img src="/img/icon.png" alt="" width={40} height={40} /><b>Temhiro</b></a>
          <nav>
            <a href="#packages">Exams</a>
            <a href="#languages">Languages</a>
            <a href="#tools">Tools</a>
            <a href="#questions">Questions</a>
          </nav>
          <GetApp />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap split">
            <div>
              <p className="ethiopic" lang="am">ተምህሮ</p>
              <h1>Ready for your next exam?</h1>
              <p className="lead">Notes, flashcards, practice questions and government books, in one app made for Ethiopian students.</p>
              <div className="actions">
                <GetApp />
                <a className="link" href="#packages">See what is inside</a>
              </div>
              <p className="small">For Android, {__APP_SIZE__} MB, version 4.6. Free for 3 days.</p>
            </div>
            <Showcase />
          </div>
        </section>

        <Packages />

        <Languages />

        <section className="tools" id="tools">
          <div className="wrap">
            <h2>Try the tools right here</h2>
            <p className="lead">They are in the app too, and they work without internet.</p>
            <div className="grid"><Streak /><Graph /><Calculator /><Timer /></div>
          </div>
        </section>

        <section className="start">
          <div className="wrap">
            <h2>Start in a few minutes</h2>
            <ol>{steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          </div>
        </section>

        <section className="questions" id="questions">
          <div className="wrap split">
            <h2>Questions students ask</h2>
            <div>{questions.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
          </div>
        </section>

        <section className="last">
          <div className="wrap">
            <img src="/img/icon.png" alt="" width={112} height={112} loading="lazy" />
            <h2>Start studying today</h2>
            <p className="lead">Download it now and try it free for 3 days.</p>
            <GetApp>Download temhiro.apk</GetApp>
            <p className="help">Need help? <a href={TELEGRAM} target="_blank" rel="noreferrer">@temhiroapp_official</a></p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>Made by <a href={MAKER} target="_blank" rel="noreferrer">@ananyatroll</a> at <a href={LAB} target="_blank" rel="noreferrer">@bayablelabs</a></p>
          <nav aria-label="More">
            <a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram</a>
            <a href="https://tinatapprivacy.netlify.app" target="_blank" rel="noreferrer">Privacy</a>
            <a href="https://tinatappterms.vercel.app" target="_blank" rel="noreferrer">Terms</a>
            <a href="https://tinatappeula.vercel.app" target="_blank" rel="noreferrer">EULA</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
