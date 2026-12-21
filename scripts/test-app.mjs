import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const { scripts } = JSON.parse(readFileSync(new URL('../app/package.json', import.meta.url)))
const run = command => execSync(command, { stdio: 'inherit' })

run(scripts.lint)
run('node handoff.test.js')
for (const suite of [
  'food', 'combos', 'restaurants', 'label', 'ask', 'mcp', 'macros',
  'whoop', 'balance', 'nutrition', 'digest', 'auth',
]) {
  run(scripts['test:' + suite])
}
run('node signout.test.js')
