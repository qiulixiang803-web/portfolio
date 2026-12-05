import React from 'react'

// Render uploaded illustrations inline and leave all other text as plain text.
export default function ArticleBody({text = ''}) {
  const parts = []
  const images = /!\[([^\]\n]*)\]\(((?:\.\/uploads|\.\/media\/articles)\/[\w-]+\.(?:jpg|jpeg|png|webp|gif))\)/gi
  let cursor = 0
  for (const match of text.matchAll(images)) {
    parts.push(text.slice(cursor, match.index))
    parts.push(<img key={match.index} className="article-illustration" src={match[2]} alt={match[1]} loading="lazy" />)
    cursor = match.index + match[0].length
  }
  return <>{parts}{text.slice(cursor)}</>
}
