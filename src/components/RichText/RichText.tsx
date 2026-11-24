import type { ReactNode } from 'react'

// Content strings are our own static JSON; only <em> and <strong> are turned into
// elements; any other markup stays as plain (escaped) text.
const TAG_RE = /<(em|strong)>(.*?)<\/\1>/g

export default function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(TAG_RE)) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const Tag = match[1] as 'em' | 'strong'
    nodes.push(<Tag key={match.index}>{match[2]}</Tag>)
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return <>{nodes}</>
}
