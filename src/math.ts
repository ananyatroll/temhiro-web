/** Works out what a student types: 2x, x^2 - 4, 3sin(x), √(9), 5!. No eval, so nothing else can run. */
export type Formula = (x: number) => number

const functions: Record<string, (v: number, degrees: boolean) => number> = {
  sin: (v, d) => Math.sin(d ? (v * Math.PI) / 180 : v),
  cos: (v, d) => Math.cos(d ? (v * Math.PI) / 180 : v),
  tan: (v, d) => Math.tan(d ? (v * Math.PI) / 180 : v),
  ln: Math.log,
  log: Math.log10,
  sqrt: Math.sqrt,
  abs: Math.abs,
}

/** Null when the text is not a finished formula. */
export function parse(text: string, degrees = false): Formula | null {
  const source = text.toLowerCase().replace(/√/g, 'sqrt').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/\s+/g, '')
  const tokens = source.match(/\d+\.?\d*|\.\d+|sin|cos|tan|ln|log|sqrt|abs|pi|e|x|[-+*/^()]/g) ?? []
  if (!source || tokens.join('') !== source) return null
  let at = 0

  function sum(): Formula {
    let left = product()
    while (tokens[at] === '+' || tokens[at] === '-') {
      const sign = tokens[at++] === '+' ? 1 : -1
      const a = left, b = product()
      left = (x) => a(x) + sign * b(x)
    }
    return left
  }
  function product(): Formula {
    let left = signed()
    for (;;) {
      const a = left, next = tokens[at]
      if (next === '*' || next === '/') {
        at++
        const b = signed()
        left = next === '*' ? (x) => a(x) * b(x) : (x) => a(x) / b(x)
      } else if (next !== undefined && !'+-^)'.includes(next)) {
        const b = power() // 2x and 3(x + 1)
        left = (x) => a(x) * b(x)
      } else return left
    }
  }
  function signed(): Formula {
    if (tokens[at] === '-') { at++; const v = signed(); return (x) => -v(x) }
    if (tokens[at] === '+') { at++; return signed() }
    return power()
  }
  function power(): Formula {
    const base = atom()
    if (tokens[at] !== '^') return base
    at++
    const up = signed()
    return (x) => base(x) ** up(x)
  }
  function atom(): Formula {
    const token = tokens[at++]
    if (token === undefined) throw new Error('unfinished')
    if (token === '(') {
      const inside = sum()
      if (tokens[at++] !== ')') throw new Error('open bracket')
      return inside
    }
    if (token === 'x') return (x) => x
    if (token === 'pi') return () => Math.PI
    if (token === 'e') return () => Math.E
    if (functions[token]) { const f = functions[token], v = atom(); return (x) => f(v(x), degrees) }
    const number = Number(token)
    if (Number.isNaN(number)) throw new Error('unexpected ' + token)
    return () => number
  }

  try {
    const formula = sum()
    return at === tokens.length ? formula : null
  } catch {
    return null
  }
}

/** sin(180°) is 0 and not 1.2e-16. */
export function show(value: number): string {
  if (!Number.isFinite(value)) return 'Not possible'
  return String(Number(value.toPrecision(10)) === 0 || Math.abs(value) < 1e-12 ? 0 : Number(value.toPrecision(10)))
}
