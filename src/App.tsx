import { useState } from 'react'

// The app is not on Google Play yet. When it is, only this link has to change.
const APP_LINK = 'https://t.me/temhiroapp_official'
const TELEGRAM = 'https://t.me/temhiroapp_official'
const LAB = 'https://www.instagram.com/bayablelabs'
const MAKER = 'https://ananyabayable.tech'

const packages = [
  { name: 'EUEE prep', text: 'Grade 9 to 12 notes, flashcards and government books for every EUEE subject, with practice questions.' },
  { name: 'UAT practice', text: 'Practice questions for the AAU, AASTU and ASTU admission tests: verbal, math and logic.' },
  { name: 'Freshman', text: 'Chapter notes, flashcards and course modules for your first-year courses.' },
  { name: 'University department', text: 'The course list of your own department, year by year. Lessons are still being added.' },
  { name: 'Exit exam prep', text: 'Practice for the national exit exam of your department.' },
]

const languages = [
  { id: 'en', name: 'English', hello: 'Hi' },
  { id: 'am', name: 'አማርኛ', hello: 'ሰላም' },
  { id: 'om', name: 'Afaan Oromoo', hello: 'Akkam' },
  { id: 'ti', name: 'ትግርኛ', hello: 'ሰላም' },
  { id: 'so', name: 'Soomaali', hello: 'Asc' },
]

const tools = [
  { id: 'streak', title: 'Study a little every day', text: 'A flame grows with your streak, and small goals tell you what to do today.' },
  { id: 'graph', title: 'See the graph', text: 'Type an equation, then move it and zoom in.' },
  { id: 'calc', title: 'A scientific calculator', text: 'Sin, cos, logs and powers. A unit converter is there too.' },
  { id: 'timer', title: 'Focus with a timer', text: 'Choose the minutes and the subject, and watch your week add up.' },
]

const steps = [
  { title: 'Get the app', text: 'Open our Telegram channel and install Temhiro on your Android phone.' },
  { title: 'Pick your exam', text: 'Tell the app what you study and choose your language.' },
  { title: 'Try it for 3 days', text: 'The free trial opens some subjects. Buy the package only if it helps you.' },
]

const questions = [
  { q: 'Does it work without internet?', a: 'Yes. Notes, flashcards and practice questions are inside the app. You download a government book once, then you can read it offline.' },
  { q: 'What happens after the 3 free days?', a: 'The lessons lock until you buy the package. Your saved pages and scores stay.' },
  { q: 'How do I pay?', a: 'Choose a package in the app and pay. Then send your payment SMS to our Telegram bot. After we check it, the bot sends you a code that opens your package.' },
  { q: 'Is there an iPhone version?', a: 'Not yet. Temhiro works on Android 7 and newer.' },
]

function Phone({ shot, alt, className = '', isFirst = false }: { shot: string; alt: string; className?: string; isFirst?: boolean }) {
  return (
    <div className={`phone ${className}`}>
      <img src={`/img/${shot}.webp`} alt={alt} width={600} height={1267} loading={isFirst ? 'eager' : 'lazy'} decoding="async" />
    </div>
  )
}

function GetApp({ children = 'Get the app' }: { children?: string }) {
  return <a className="button" href={APP_LINK} target="_blank" rel="noreferrer">{children}</a>
}

function Languages() {
  const [chosen, choose] = useState('en')
  return (
    <section className="languages" id="languages">
      <div className="wrap split">
        <div>
          <h2>It speaks your language</h2>
          <p className="lead">Tap one and see the app change.</p>
          <div className="choices" role="group" aria-label="App language">
            {languages.map((l) => (
              <button key={l.id} aria-pressed={chosen === l.id} onClick={() => choose(l.id)}>
                <span>{l.hello}</span>
                <small>{l.name}</small>
              </button>
            ))}
          </div>
        </div>
        {/* All five stay on top of each other, so a tap shows the next one at once */}
        <div className="phone stack">
          {languages.map((l) => (
            <img key={l.id} src={`/img/home-${l.id}.webp`} alt={chosen === l.id ? `The home page of the app in ${l.name}` : ''} aria-hidden={chosen !== l.id}
              className={chosen === l.id ? 'on' : ''} width={600} height={1267} loading="lazy" decoding="async" />
          ))}
        </div>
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
              <p className="small">For Android. Free for 3 days.</p>
            </div>
            <div className="fan">
              <Phone shot="home-dark" alt="" className="left" isFirst />
              <Phone shot="choose-dark" alt="" className="right" isFirst />
              <Phone shot="home-en" alt="The home page of Temhiro with the EUEE subjects" className="front" isFirst />
            </div>
          </div>
        </section>

        <section className="packages" id="packages">
          <div className="wrap split">
            <h2>Pick your exam and start with it</h2>
            <ul>
              {packages.map((p) => <li key={p.name}><h3>{p.name}</h3><p>{p.text}</p></li>)}
            </ul>
          </div>
        </section>

        <Languages />

        <section className="tools" id="tools">
          <div className="wrap">
            <h2>The tools you study with</h2>
            <div className="grid">
              {tools.map((x) => (
                <article key={x.id} className={x.id}>
                  <div><h3>{x.title}</h3><p>{x.text}</p></div>
                  <Phone shot={x.id} alt="" />
                </article>
              ))}
            </div>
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
            <p className="lead">Join us on Telegram at @temhiroapp_official and get the app.</p>
            <GetApp>Open Telegram</GetApp>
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
