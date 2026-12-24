import type { ReactNode } from 'react'

type MaltinerTextProps = {
  text: string
}

const FALLBACK_CHARS = /[0-9&|]/

function toMaltinerGlyphs(text: string) {
  return text
    .replaceAll('I', 'l')
    .replaceAll('’', "'")
    .replaceAll('‘', "'")
    .replaceAll('–', '-')
    .replaceAll('—', '-')
}

function renderVisible(text: string) {
  const visual = toMaltinerGlyphs(text)
  const parts: ReactNode[] = []
  let buffer = ''
  let fallback = false

  const flush = () => {
    if (!buffer) return
    parts.push(
      fallback ? (
        <span key={parts.length} className="maltiner-fallback">
          {buffer}
        </span>
      ) : (
        buffer
      ),
    )
    buffer = ''
  }

  for (const char of visual) {
    const needsFallback = FALLBACK_CHARS.test(char)
    if (buffer && needsFallback !== fallback) flush()
    fallback = needsFallback
    buffer += char
  }

  flush()
  return parts
}

export function MaltinerText({ text }: MaltinerTextProps) {
  return (
    <span className="maltiner-text">
      <span aria-hidden="true">{renderVisible(text)}</span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
