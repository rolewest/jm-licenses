#!/usr/bin/env node
// Offline verifier for the jm-licenses repository folder.
//
// It does not modify anything and it does not touch Git or the network. Run it from the
// repository root:
//
//   node scripts/verify-release-assets.mjs
//
// It checks the 19 release assets against release-assets/SHA256SUMS and each tag manifest,
// cross-checks every per-tag SHA256SUMS, and confirms the canonical licence texts, notice
// bundles and tag folders are complete.

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const problems = []
const fail = (message) => problems.push(message)
const sha256 = (file) => {
  const hash = crypto.createHash('sha256')
  const fd = fs.openSync(file, 'r')
  try {
    const buffer = Buffer.allocUnsafe(1024 * 1024)
    for (;;) {
      const read = fs.readSync(fd, buffer, 0, buffer.length, null)
      if (!read) break
      hash.update(buffer.subarray(0, read))
    }
  } finally {
    fs.closeSync(fd)
  }
  return hash.digest('hex')
}

function parseSums(file) {
  const map = new Map()
  if (!fs.existsSync(file)) {
    fail('missing checksum file: ' + path.relative(ROOT, file))
    return map
  }
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const value = line.trim()
    if (!value) continue
    const match = /^([a-f0-9]{64})\s+(\S+)$/i.exec(value)
    if (!match) {
      fail('unreadable checksum line in ' + path.relative(ROOT, file) + ': ' + value)
      continue
    }
    map.set(match[2], match[1].toLowerCase())
  }
  return map
}

const releaseDir = path.join(ROOT, 'release-assets')
const rootSums = parseSums(path.join(releaseDir, 'SHA256SUMS'))
const assetsOnDisk = fs.existsSync(releaseDir)
  ? fs.readdirSync(releaseDir).filter((name) => name !== 'SHA256SUMS').sort()
  : []
if (assetsOnDisk.length !== 19) fail('expected 19 release assets, found ' + assetsOnDisk.length)
const missing = [...rootSums.keys()].filter((name) => !assetsOnDisk.includes(name))
const extra = assetsOnDisk.filter((name) => !rootSums.has(name))
if (missing.length) fail('assets listed in SHA256SUMS but missing from release-assets/: ' + missing.join(', '))
if (extra.length) fail('assets not listed in SHA256SUMS: ' + extra.join(', '))

let verifiedAssets = 0
for (const [name, expected] of [...rootSums.entries()].sort()) {
  const file = path.join(releaseDir, name)
  if (!fs.existsSync(file)) continue
  const size = fs.statSync(file).size
  const digest = sha256(file)
  if (digest !== expected) fail(name + ': SHA-256 mismatch (expected ' + expected + ', got ' + digest + ')')
  else verifiedAssets += 1
  if (!size) fail(name + ': asset is empty')
}

const licences = fs.existsSync(path.join(ROOT, 'LICENSES'))
  ? fs.readdirSync(path.join(ROOT, 'LICENSES')).filter((name) => name.endsWith('.txt')).sort()
  : []
if (licences.length !== 16) fail('expected 16 canonical licence texts, found ' + licences.length)
for (const name of licences) {
  if (fs.statSync(path.join(ROOT, 'LICENSES', name)).size < 100) fail('LICENSES/' + name + ' is unexpectedly small')
}

const noticesRoot = path.join(ROOT, 'notices')
const bundles = []
if (fs.existsSync(noticesRoot)) {
  for (const dist of fs.readdirSync(noticesRoot).sort()) {
    const distDir = path.join(noticesRoot, dist)
    if (!fs.statSync(distDir).isDirectory()) continue
    for (const tag of fs.readdirSync(distDir).sort()) {
      const legal = path.join(distDir, tag, 'legal')
      if (!fs.existsSync(legal) || !fs.statSync(legal).isDirectory()) continue
      bundles.push({ dist, tag, dir: legal })
      const requiredFiles = ['THIRD-PARTY-NOTICES.md', 'THIRD-PARTY-LICENSES.txt', 'SOURCE-OFFERS.md', 'ATTRIBUTION.json']
      if (dist === 'video-studio-runtimes') requiredFiles.push('REPLACEMENT.md')
      for (const required of requiredFiles) {
        const file = path.join(legal, required)
        if (!fs.existsSync(file) || fs.statSync(file).size === 0) fail(dist + '/' + tag + '/legal/' + required + ' is missing or empty')
      }
      let attribution = null
      try { attribution = JSON.parse(fs.readFileSync(path.join(legal, 'ATTRIBUTION.json'), 'utf8')) } catch (error) {
        fail(dist + '/' + tag + '/legal/ATTRIBUTION.json is not valid JSON: ' + error.message)
      }
      const upstreamCount = attribution && attribution.counts ? Number(attribution.counts.upstreamNoticeFiles) : 0
      const up = path.join(legal, 'upstream-notices')
      // Minimal bundles have zero third-party components and no upstream-notices folder.
      if (upstreamCount > 0 && !fs.existsSync(up)) fail(dist + '/' + tag + '/legal/upstream-notices is missing')
    }
  }
}
if (bundles.length !== 10) fail('expected 10 notice bundles, found ' + bundles.length)

const releasesRoot = path.join(ROOT, 'releases')
const tags = fs.existsSync(releasesRoot) ? fs.readdirSync(releasesRoot).filter((n) => fs.statSync(path.join(releasesRoot, n)).isDirectory()).sort() : []
if (tags.length !== 16) fail('expected 16 release tags, found ' + tags.length)
const tagAssetEntries = new Map()
let tagsWithChecksums = 0
let manifestAssetRefs = 0
for (const tag of tags) {
  const dir = path.join(releasesRoot, tag)
  const manifestFile = path.join(dir, 'manifest.json')
  const sumsFile = path.join(dir, 'SHA256SUMS')
  if (!fs.existsSync(manifestFile)) { fail('missing releases/' + tag + '/manifest.json'); continue }
  if (!fs.existsSync(sumsFile)) { fail('missing releases/' + tag + '/SHA256SUMS'); continue }
  let manifest
  try { manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8')) } catch (error) {
    fail('releases/' + tag + '/manifest.json is not valid JSON: ' + error.message)
    continue
  }
  const sums = parseSums(sumsFile)
  let ok = true
  for (const [name, digest] of sums) {
    const expected = rootSums.get(name)
    if (!expected) { fail('releases/' + tag + '/SHA256SUMS lists an asset not in release-assets/: ' + name); ok = false }
    else if (expected.toLowerCase() !== digest.toLowerCase()) { fail('releases/' + tag + '/SHA256SUMS disagrees with root SHA256SUMS for ' + name); ok = false }
  }
  if (ok) tagsWithChecksums += 1
  const refs = [
    ...(Array.isArray(manifest.legalBundles) ? manifest.legalBundles : []),
    ...(Array.isArray(manifest.sourceUnits) ? manifest.sourceUnits : []),
    ...(Array.isArray(manifest.optionalAssets) ? manifest.optionalAssets : []),
  ]
  for (const ref of refs) {
    const name = ref.name || ref.asset
    if (!name) continue
    manifestAssetRefs += 1
    const assetFile = path.join(releaseDir, name)
    if (!fs.existsSync(assetFile)) { fail('manifest ' + tag + ' names missing asset ' + name); continue }
    if (!rootSums.has(name)) fail('manifest ' + tag + ' names asset not in SHA256SUMS: ' + name)
    if (ref.sha256 && String(ref.sha256).toLowerCase() !== rootSums.get(name)) fail('manifest ' + tag + ' hash disagrees for ' + name)
    if (ref.bytes && Number(ref.bytes) !== fs.statSync(assetFile).size) fail('manifest ' + tag + ' byte size disagrees for ' + name)
  }
  tagAssetEntries.set(tag, [...sums.keys()].sort())
}

let verification = null
try {
  verification = JSON.parse(fs.readFileSync(path.join(ROOT, 'VERIFICATION.json'), 'utf8'))
} catch (error) {
  fail('VERIFICATION.json is missing or unreadable: ' + error.message)
}
if (verification) {
  if (verification.canonicalLicenceTexts !== licences.length) fail('VERIFICATION.json canonicalLicenceTexts disagrees')
  if (verification.noticeBundles !== bundles.length) fail('VERIFICATION.json noticeBundles disagrees')
  if (verification.releaseTags !== tags.length) fail('VERIFICATION.json releaseTags disagrees')
  if (verification.releaseAssets !== assetsOnDisk.length) fail('VERIFICATION.json releaseAssets disagrees')
  for (const bundle of verification.bundles || []) {
    if (!rootSums.has(bundle.asset)) fail('VERIFICATION.json names missing bundle asset ' + bundle.asset)
    else if (rootSums.get(bundle.asset) !== bundle.assetSha256) fail('VERIFICATION.json bundle hash disagrees for ' + bundle.asset)
  }
  for (const unit of [...(verification.sourceUnits || []), ...(verification.optionalAssets || [])]) {
    if (!rootSums.has(unit.asset)) fail('VERIFICATION.json names missing asset ' + unit.asset)
    else if (rootSums.get(unit.asset) !== unit.sha256) fail('VERIFICATION.json hash disagrees for ' + unit.asset)
  }
}

const gitignore = fs.existsSync(path.join(ROOT, '.gitignore')) ? fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8') : ''
if (!/^\/release-assets\/\s*$/m.test(gitignore)) fail('.gitignore does not ignore /release-assets/')

if (problems.length) {
  console.error('jm-licenses verification FAILED (' + problems.length + ' problem(s)):')
  for (const problem of problems) console.error(' - ' + problem)
  process.exit(1)
}

console.log(JSON.stringify({
  ok: true,
  canonicalLicenceTexts: licences.length,
  noticeBundles: bundles.length,
  releaseTags: tags.length,
  tagsWithValidChecksumFiles: tagsWithChecksums,
  releaseAssetsVerified: verifiedAssets,
  manifestAssetReferencesVerified: manifestAssetRefs,
  releaseAssetsIgnoredByGitignore: true,
  totalBytes: [...rootSums.keys()].reduce((sum, name) => sum + fs.statSync(path.join(releaseDir, name)).size, 0),
}, null, 2))
