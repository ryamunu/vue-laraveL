import { readFile, writeFile } from 'node:fs/promises'

// Keep generated HTML consistent across Windows and Unix builds.
const path = new URL('../docs/index.html', import.meta.url)
const html = await readFile(path, 'utf8')
await writeFile(path, html.replace(/\r+\n/g, '\n'))
