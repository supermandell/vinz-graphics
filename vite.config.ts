import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const fontsDir = path.resolve('public/fonts')

function optionalPublicFonts(): Plugin {
  const stripMissingFaces = (css: string) => {
    const parts = css.split(/(\/\*[\s\S]*?\*\/)/g)
    return parts
      .map((part) => {
        if (part.startsWith('/*')) return part
        return part.replace(/@font-face\s*\{[^}]*url\("\/fonts\/([^"]+)"\)[^}]*\}/g, (block, file: string) => {
          if (fs.existsSync(path.join(fontsDir, file))) return block
          return `/* Optional font not installed yet: ${file} */`
        })
      })
      .join('')
  }

  return {
    name: 'optional-public-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (!id.replace(/\\/g, '/').endsWith('/src/styles/fonts.css')) return
      return stripMissingFaces(code)
    },
    configureServer(server) {
      server.watcher.add(fontsDir)
      const reloadIfFont = (file: string) => {
        if (file.startsWith(fontsDir)) server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reloadIfFont)
      server.watcher.on('unlink', reloadIfFont)
    },
  }
}

export default defineConfig({
  plugins: [optionalPublicFonts(), react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
})
