import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const imageDirectory = 'src/assets/projects'
const sourceDirectory = 'src'
const minimumSize = 300 * 1024

const replacements = new Map()

let totalOriginal = 0
let totalOptimized = 0

async function getFiles(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  })

  const files = await Promise.all(
    entries.map((entry) => {
      const filePath = path.join(directory, entry.name)

      return entry.isDirectory()
        ? getFiles(filePath)
        : filePath
    })
  )

  return files.flat()
}

async function optimizeImages() {
  const files = await getFiles(imageDirectory)

  for (const file of files) {
    if (!file.toLowerCase().endsWith('.png')) continue

    const original = await fs.stat(file)

    if (original.size < minimumSize) continue

    const output = file.replace(/\.png$/i, '.webp')

    await sharp(file)
      .webp({ quality: 90 })
      .toFile(output)

    const optimized = await fs.stat(output)

    if (optimized.size >= original.size) {
      await fs.unlink(output)
      continue
    }

    totalOriginal += original.size
    totalOptimized += optimized.size

    const oldPath = path
      .relative(sourceDirectory, file)
      .replaceAll('\\', '/')

    const newPath = path
      .relative(sourceDirectory, output)
      .replaceAll('\\', '/')

    replacements.set(oldPath, newPath)

    const reduction = (
      (1 - optimized.size / original.size) * 100
    ).toFixed(1)

    console.log(
      `${path.basename(file)}: ` +
      `${(original.size / 1024).toFixed(0)} KB → ` +
      `${(optimized.size / 1024).toFixed(0)} KB ` +
      `(${reduction}% smaller)`
    )
  }
}

async function updateReferences() {
  const files = await getFiles(sourceDirectory)

  for (const file of files) {
    if (!/\.(js|jsx|ts|tsx|css)$/.test(file)) continue

    const original = await fs.readFile(file, 'utf8')
    let updated = original

    for (const [oldPath, newPath] of replacements) {
      updated = updated.replaceAll(oldPath, newPath)
    }

    if (updated !== original) {
      await fs.writeFile(file, updated)
      console.log(`Updated references: ${file}`)
    }
  }
}

async function main() {
  console.log('\nOptimizing project images...\n')

  await optimizeImages()
  await updateReferences()

  console.log('\n--- Optimization Summary ---')

  console.log(`Images optimized: ${replacements.size}`)

  console.log(
    `Original size: ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`
  )

  console.log(
    `Optimized size: ${(totalOptimized / 1024 / 1024).toFixed(2)} MB`
  )

  console.log(
    `Total saved: ${((totalOriginal - totalOptimized) / 1024 / 1024).toFixed(2)} MB`
  )

  console.log('\nOriginal PNG files preserved.')
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})