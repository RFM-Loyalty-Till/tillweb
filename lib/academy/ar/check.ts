// Checks the Arabic guide translations against the English guides. Run from the repo root:
//   npx tsc --outDir /tmp/academy-ar-check --module commonjs --target es2020 --skipLibCheck lib/academy/ar/check.ts && node /tmp/academy-ar-check/ar/check.js
// Pass topic file names to check only those, e.g. `node /tmp/academy-ar-check/ar/check.js orders payments`.

import { guides } from '../guides'
import { guidesAr } from './guides'

const ARABIC = /[؀-ۿ]/
const ARABIC_DIGITS = /[٠-٩۰-۹]/
const BAD_PUNCTUATION = /[—–]|(?<![A-Za-z0-9]),(?= [؀-ۿ])|[؀-ۿ]\?/

export function checkTranslations(topics: string[] = []): string[] {
  const problems: string[] = []
  for (const guide of guides) {
    if (topics.length > 0 && !topics.includes(guide.topic)) continue
    const ar = guidesAr[guide.slug]
    if (!ar) {
      problems.push(`${guide.slug}: no translation`)
      continue
    }
    const count = (name: string, a: unknown[] | undefined, b: unknown[] | undefined) => {
      if ((a?.length ?? 0) !== (b?.length ?? 0)) problems.push(`${guide.slug}: ${name} has ${a?.length ?? 0}, English has ${b?.length ?? 0}`)
    }
    count('intro', ar.intro, guide.intro)
    count('steps', ar.steps, guide.steps)
    count('goodToKnow', ar.goodToKnow, guide.goodToKnow)
    count('troubleshooting', ar.troubleshooting, guide.troubleshooting)
    if (ar.summary.length > 160) problems.push(`${guide.slug}: summary is ${ar.summary.length} characters (keep it under 160)`)
    const strings: [string, string][] = [
      ['title', ar.title],
      ['summary', ar.summary],
      ...ar.intro.map((text, i): [string, string] => [`intro[${i}]`, text]),
      ...ar.steps.flatMap((step, i): [string, string][] => [
        [`steps[${i}].title`, step.title],
        [`steps[${i}].detail`, step.detail],
      ]),
      ...[...(ar.goodToKnow ?? []), ...(ar.troubleshooting ?? [])].flatMap((note, i): [string, string][] => [
        [`note[${i}].title`, note.title],
        [`note[${i}].detail`, note.detail],
      ]),
    ]
    for (const [where, text] of strings) {
      if (!text || !text.trim()) problems.push(`${guide.slug}: ${where} is empty`)
      else if (!ARABIC.test(text)) problems.push(`${guide.slug}: ${where} has no Arabic text: "${text}"`)
      if (ARABIC_DIGITS.test(text)) problems.push(`${guide.slug}: ${where} uses Arabic-Indic digits; use 0-9`)
      if (BAD_PUNCTUATION.test(text)) problems.push(`${guide.slug}: ${where} has a dash or Latin punctuation after Arabic: "${text}"`)
      if (text !== text.trim() || /\s{2,}/.test(text)) problems.push(`${guide.slug}: ${where} has stray spaces`)
    }
  }
  for (const slug of Object.keys(guidesAr)) {
    if (!guides.some((guide) => guide.slug === slug)) problems.push(`${slug}: translation for a guide that does not exist`)
  }
  return problems
}

if (require.main === module) {
  const problems = checkTranslations(process.argv.slice(2))
  for (const problem of problems) console.log(problem)
  console.log(problems.length === 0 ? 'OK: translations match the English guides' : `${problems.length} problem(s)`)
  process.exit(problems.length === 0 ? 0 : 1)
}
