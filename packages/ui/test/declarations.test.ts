import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

async function declarationFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name)
      return entry.isDirectory() ? declarationFiles(path) : Promise.resolve([path])
    }),
  )
  return files.flat().filter((path) => /\.d\.[cm]?ts$/.test(path))
}

describe('public declarations', () => {
  it('do not expose Base UI names or types', async () => {
    const files = await declarationFiles(resolve(process.cwd(), 'dist'))
    expect(files.length).toBeGreaterThan(0)

    for (const file of files) {
      const declaration = await readFile(file, 'utf8')
      expect(declaration).not.toMatch(
        /@base-ui|BaseUI|BaseSelect|BaseDialog|BaseButton|BaseTabs|BaseCollapsible/,
      )
    }
  })
})
