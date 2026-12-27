// The app reads public/version.json to see if there is a newer one.
//   node scripts/version.mjs 26 3.5   after putting a new public/temhiro.apk here: writes the file
//   node scripts/version.mjs          before every build: stops when the two do not belong together
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('../public/version.json', import.meta.url)
const apk = readFileSync(new URL('../public/temhiro.apk', import.meta.url))
const sha256 = createHash('sha256').update(apk).digest('hex')
const [code, name] = process.argv.slice(2)

if (code) {
  if (!/^\d+$/.test(code) || !name) throw new Error('Use: node scripts/version.mjs 26 3.5')
  writeFileSync(FILE, JSON.stringify({ code: Number(code), name, size: apk.length, sha256 }, null, 2) + '\n')
} else {
  const said = JSON.parse(readFileSync(FILE, 'utf8'))
  if (said.sha256 !== sha256 || said.size !== apk.length) {
    console.error('public/version.json is not about this temhiro.apk. Run: node scripts/version.mjs <code> <name>')
    process.exit(1)
  }
}
