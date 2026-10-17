#!/usr/bin/env node

/**
 * Collects the licenses of every production dependency into
 * src/core/legal/licenses.json so they ship inside the app binary and stay
 * readable offline. Run `npm install` first, and again before each release.
 */

const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const checker = require('license-checker-rseidelsohn')

const root = process.cwd()
const outFile = path.join(root, 'src/core/legal/licenses.json')
const ownName = require(path.join(root, 'package.json')).name

function readLicenseText(file) {
  if (!file || !fs.existsSync(file)) return undefined
  // README files are reported as license files by the checker when no LICENSE exists.
  if (!/licen[cs]e|copying|notice/i.test(path.basename(file))) return undefined
  return fs.readFileSync(file, 'utf8').trim()
}

checker.init({ start: root, production: true }, (error, found) => {
  if (error) {
    console.error(error)
    process.exit(1)
  }

  const texts = {}
  const packages = []

  for (const [id, info] of Object.entries(found)) {
    const at = id.lastIndexOf('@')
    const name = id.slice(0, at)
    const version = id.slice(at + 1)
    if (name === ownName) continue

    const text = readLicenseText(info.licenseFile)
    let textId
    if (text) {
      textId = crypto.createHash('sha1').update(text).digest('hex').slice(0, 12)
      texts[textId] = text
    }

    packages.push({
      name,
      version,
      license: Array.isArray(info.licenses)
        ? info.licenses.join(' OR ')
        : String(info.licenses),
      repository: info.repository,
      textId,
    })
  }

  packages.sort((a, b) => a.name.localeCompare(b.name))

  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(
    outFile,
    `${JSON.stringify({ generatedAt: new Date().toISOString(), packages, texts }, null, 2)}\n`,
  )
  console.log(
    `Wrote ${packages.length} packages and ${Object.keys(texts).length} unique license texts to ${path.relative(root, outFile)}`,
  )
})
