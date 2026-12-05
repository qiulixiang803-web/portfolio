import React from 'react'

function parts(date) {
  const [year, month, day] = String(date || '').split('-')
  return { year: year || '未分组', month: month || '', day: day || '' }
}

export default function ArticleList({ articles, onOpen }) {
  const sorted = [...articles].sort((a, b) => String(b.date).localeCompare(String(a.date)))
  const groups = []
  for (const article of sorted) {
    const year = parts(article.date).year
    let group = groups.find(item => item.year === year)
    if (!group) groups.push(group = { year, items: [] })
    group.items.push(article)
  }

  return <div className="articleArchive">
    <div className="articleArchiveHead">
      <span>AI 深度观察</span>
      <small>{articles.length} 篇 · 2024—2026</small>
    </div>
    {groups.map(group => <section className="articleYear" key={group.year}>
      <div className="articleYearLabel">
        <b>{group.year}</b>
        <span>{group.items.length} 篇</span>
      </div>
      <div className="articleYearList">
        {group.items.map((article, index) => {
          const d = parts(article.date)
          return <button type="button" className="articleRow" key={article.id} onClick={() => onOpen(article)}>
            <span className="articleDate"><b>{d.month}.{d.day}</b><small>{String(index + 1).padStart(2, '0')}</small></span>
            <span className="articleText">
              <small className="articleCategory">{article.category || 'AI 深度观察'}</small>
              <h3>{article.title}</h3>
              {article.summary && <p>{article.summary}</p>}
            </span>
            <span className="articleArrow" aria-hidden="true">↗</span>
          </button>
        })}
      </div>
    </section>)}
  </div>
}
