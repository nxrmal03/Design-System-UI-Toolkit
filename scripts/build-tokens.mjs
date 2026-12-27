// Generates src/lib/styles/tokens.css from tokens/tokens.json.
import { readFileSync, writeFileSync } from 'node:fs'

const source = new URL('../tokens/tokens.json', import.meta.url)
const target = new URL('../src/lib/styles/tokens.css', import.meta.url)

const kebab = (key) => key.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase()

function flatten(node, path) {
  if ('value' in node) return [`  --${path.join('-')}: ${node.value};`]
  return Object.entries(node).flatMap(([key, child]) => flatten(child, [...path, kebab(key)]))
}

const { ds } = JSON.parse(readFileSync(source, 'utf8'))
const lines = flatten(ds, ['ds'])

writeFileSync(
  target,
  `/* Generated from tokens/tokens.json by "npm run tokens". Do not edit by hand. */\n:root {\n${lines.join('\n')}\n}\n`,
)
console.log(`Wrote ${lines.length} tokens to src/lib/styles/tokens.css`)
