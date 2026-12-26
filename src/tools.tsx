import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { parse, show } from './math'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function Streak() {
  const [count, setCount] = useState(3)
  return (
    <article className="streak">
      <h3>Study a little every day</h3>
      <p>Tap a day and watch your flame grow.</p>
      <div className="flame">
        <svg viewBox="0 0 100 118" aria-hidden="true" style={{ transform: `scale(${count ? 0.4 + count * 0.086 : 0.3})`, opacity: count ? 1 : 0.35 }}>
          <path fill="#e2401c" d="M52 2c4 18 24 27 32 46 3-6 3-12 1-18 12 14 15 29 13 45-3 26-23 41-48 41S4 100 2 77c-2-18 8-29 19-41C34 23 47 17 52 2z" />
          <path fill="#f97316" d="M51 30c3 13 17 20 23 35 7 19-2 47-25 49-22-1-34-17-31-36 3-20 28-27 33-48z" />
          <path fill="#fcd34d" d="M51 62c2 8 13 13 14 27 1 14-6 24-16 25-11-1-17-10-15-22 2-13 15-17 17-30z" />
        </svg>
      </div>
      <p className="count" aria-live="polite"><b>{count}</b> {count === 1 ? 'day' : 'days'} in a row</p>
      <div className="days">
        {days.map((day, i) => (
          <button key={day} aria-pressed={i < count} onClick={() => setCount(count === i + 1 ? i : i + 1)}><i aria-hidden="true" />{day}</button>
        ))}
      </div>
    </article>
  )
}

const samples = ['x^2 - 4', '3sin(x)', 'x^3/9 - x', '6/x']
const WIDTH = 440, HEIGHT = 300

export function Graph() {
  const [text, setText] = useState(samples[0])
  const [view, setView] = useState({ x: 0, y: 0, unit: 26 }) // the middle of the picture, and the size of one step
  const box = useRef<SVGSVGElement>(null)
  const drag = useRef<{ x: number; y: number } | null>(null)
  const formula = useMemo(() => parse(text), [text])

  const path = useMemo(() => {
    if (!formula) return ''
    let d = '', before = NaN
    for (let px = 0; px <= WIDTH; px += 1) {
      const y = formula(view.x + (px - WIDTH / 2) / view.unit)
      const py = HEIGHT / 2 - (y - view.y) * view.unit
      const isGap = !Number.isFinite(py) || Math.abs(py) > 5000
      // A jump over the whole picture is a break in the curve, as in 6/x
      if (!isGap) d += `${Number.isNaN(before) || Math.abs(py - before) > HEIGHT * 2 ? 'M' : 'L'}${px} ${py.toFixed(1)}`
      before = isGap ? NaN : py
    }
    return d
  }, [formula, view])

  const step = [1, 2, 5, 10, 20, 50].find((s) => s * view.unit >= 34) ?? 100
  const lines = (middle: number, size: number) => {
    const first = Math.ceil((middle - size / 2 / view.unit) / step), last = Math.floor((middle + size / 2 / view.unit) / step)
    return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * step)
  }
  const left = (x: number) => WIDTH / 2 + (x - view.x) * view.unit
  const top = (y: number) => HEIGHT / 2 - (y - view.y) * view.unit
  const zoom = (by: number) => setView((v) => ({ ...v, unit: Math.min(120, Math.max(8, v.unit * by)) }))
  const move = (e: PointerEvent) => {
    if (!drag.current || !box.current) return
    const scale = WIDTH / box.current.clientWidth
    const dx = (e.clientX - drag.current.x) * scale, dy = (e.clientY - drag.current.y) * scale
    drag.current = { x: e.clientX, y: e.clientY }
    setView((v) => ({ ...v, x: v.x - dx / v.unit, y: v.y + dy / v.unit }))
  }

  return (
    <article className="graph">
      <h3>See the graph</h3>
      <p>Type an equation. Drag the picture to move it.</p>
      <div className="plot">
        <svg ref={box} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`Graph of y = ${text}`}
          onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId) }}
          onPointerMove={move} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
          {lines(view.x, WIDTH).map((x) => <g key={`x${x}`}><line x1={left(x)} x2={left(x)} y1="0" y2={HEIGHT} className={x ? '' : 'axis'} />{x !== 0 && <text x={left(x)} y={Math.min(HEIGHT - 6, Math.max(14, top(0) + 16))}>{x}</text>}</g>)}
          {lines(view.y, HEIGHT).map((y) => <g key={`y${y}`}><line y1={top(y)} y2={top(y)} x1="0" x2={WIDTH} className={y ? '' : 'axis'} />{y !== 0 && <text className="side" x={Math.min(WIDTH - 24, Math.max(6, left(0) + 6))} y={top(y) + 4}>{y}</text>}</g>)}
          <path d={path} />
        </svg>
        <div className="zoom">
          <button aria-label="Zoom in" onClick={() => zoom(1.4)}>+</button>
          <button aria-label="Zoom out" onClick={() => zoom(1 / 1.4)}>−</button>
        </div>
      </div>
      <label className="equation">y =<input value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoCapitalize="off" autoComplete="off" aria-invalid={!formula} /></label>
      <div className="samples">{samples.map((s) => <button key={s} aria-pressed={s === text} onClick={() => { setText(s); setView({ x: 0, y: 0, unit: 26 }) }}>{s}</button>)}</div>
    </article>
  )
}

const keys = ['sin', 'cos', 'tan', '√', '^', '7', '8', '9', '(', ')', '4', '5', '6', '×', '÷', '1', '2', '3', '+', '−', '0', '.', 'π', 'C', '=']

export function Calculator() {
  const [text, setText] = useState('')
  const [degrees, setDegrees] = useState(true)
  const [isAnswer, setIsAnswer] = useState(false)
  const formula = parse(text, degrees)
  const isNumber = text !== '' && !Number.isNaN(Number(text))
  const error = text === 'Not possible' || text === 'Check this'

  function press(key: string) {
    if (key === 'C') { setText(''); setIsAnswer(false) }
    else if (key === '=') {
      if (!text) return
      setText(formula ? show(formula(0)) : 'Check this')
      setIsAnswer(true)
    } else {
      const next = ['sin', 'cos', 'tan', '√'].includes(key) ? key + '(' : key
      // After an answer a digit starts again, and + goes on with the answer
      setText((error || (isAnswer && !'^×÷+−'.includes(key)) ? '' : text) + next)
      setIsAnswer(false)
    }
  }

  return (
    <article className="calc">
      <h3>A scientific calculator</h3>
      <p>Go on, press the keys. This one works.</p>
      <div className="screen">
        <button onClick={() => setDegrees(!degrees)}>{degrees ? 'Degrees' : 'Radians'}</button>
        <output aria-live="polite">{text || '0'}</output>
        <small>{formula && !isNumber ? `= ${show(formula(0))}` : '\u00a0'}</small>
      </div>
      <div className="keys">{keys.map((k) => <button key={k} className={k === '=' ? 'equals' : /[0-9.]/.test(k) ? 'digit' : ''} aria-label={k === 'C' ? 'Clear' : k === '√' ? 'Square root' : undefined} onClick={() => press(k)}>{k}</button>)}</div>
    </article>
  )
}

const ROUND = 2 * Math.PI * 88

export function Timer() {
  const [minutes, setMinutes] = useState(25)
  const [left, setLeft] = useState(25 * 60)
  const [end, setEnd] = useState<number | null>(null)

  useEffect(() => {
    if (end === null) return
    const tick = setInterval(() => {
      const now = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(now)
      if (now === 0) setEnd(null)
    }, 250)
    return () => clearInterval(tick)
  }, [end])

  const isDone = left === 0
  const choose = (m: number) => { setMinutes(m); setLeft(m * 60); setEnd(null) }
  return (
    <article className="timer">
      <h3>Focus with a timer</h3>
      <p>Set your minutes and start studying now.</p>
      <div className="ring">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="88" />
          <circle cx="100" cy="100" r="88" className="left" strokeDasharray={ROUND} strokeDashoffset={ROUND * (1 - left / (minutes * 60))} />
        </svg>
        <div role="timer"><b>{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</b><span>{isDone ? 'Well done' : end ? 'Stay with it' : left < minutes * 60 ? 'Paused' : 'Ready'}</span></div>
      </div>
      <label className="minutes"><span>How long</span><b>{minutes} min</b>
        <input type="range" min="5" max="60" step="5" value={minutes} onChange={(e) => choose(Number(e.target.value))} />
      </label>
      <div className="row">
        <button className="go" onClick={() => isDone ? choose(minutes) : setEnd(end ? null : Date.now() + left * 1000)}>{isDone ? 'Again' : end ? 'Pause' : 'Start'}</button>
        {left < minutes * 60 && !isDone && <button onClick={() => choose(minutes)}>Reset</button>}
      </div>
    </article>
  )
}
