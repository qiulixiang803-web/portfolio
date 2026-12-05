import React, { useState } from 'react'

const PAGE_SIZE = 3

function parts(date) {
  const [, month, day] = String(date || '').split('-')
  return { month: month || '', day: day || '' }
}

export default function ArticleList({ articles, onOpen }) {
  const [page, setPage] = useState(0)
  const sorted = [...articles].sort((a, b) => String(a.date).localeCompare(String(b.date)))
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages - 1)
  const visible = sorted.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE)

  function go(next) {
    setPage(Math.max(0, Math.min(totalPages - 1, next)))
  }

  return <div className="articlePaged">
    <div className="articlePagedList">
      {visible.map((article, index) => {
        const d = parts(article.date)
        return <button type="button" className="articleRow" key={article.id} onClick={() => onOpen(article)}>
          <span className="articleDate"><b>{d.month}.{d.day}</b><small>{String(safePage * PAGE_SIZE + index + 1).padStart(2, '0')}</small></span>
          <span className="articleText">
            <small className="articleCategory">AI 深度观察</small>
            <h3>{article.title}</h3>
            {article.summary && <p>{article.summary}</p>}
          </span>
          <span className="articleArrow" aria-hidden="true">↗</span>
        </button>
      })}
    </div>
    <div className="articlePager">
      <button type="button" onClick={() => go(safePage - 1)} disabled={safePage === 0}>← 上一页</button>
      <span>第 {safePage + 1} 页</span>
      <button type="button" onClick={() => go(safePage + 1)} disabled={safePage >= totalPages - 1}>下一页 →</button>
    </div>
  </div>
}
