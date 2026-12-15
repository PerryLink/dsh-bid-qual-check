import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { loadRuleset } from '../src/shared/ruleset.ts'

const here = dirname(fileURLToPath(import.meta.url))
const rulesPath = join(here, '..', 'rules', 'bid-qual-check.yaml')

describe('regression: rule metadata', () => {
  it('BQ-006 title names only the fields the check reads', async () => {
    const pack = await loadRuleset(await readFile(rulesPath, 'utf8'))
    const rule = pack.rules.find((entry) => entry.id === 'BQ-006')
    expect(rule?.title).toBe('核对表应声明项目与投标人')
  })
})
