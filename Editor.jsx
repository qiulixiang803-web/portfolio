import React, { useEffect, useRef, useState } from 'react'
import { repositoryUrl } from './repositoryUrl.js'
import { clipboardParts, importArticlePaste } from './articlePaste.js'
import ArticleBody from './ArticleBody.jsx'
import './editor.css'

export const canEdit = import.meta.env.DEV && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)

const sections = {
  profile: { label: '个人信息', fields: { name:'姓名', role:'职业', age:'年龄', ethnicity:'民族', phone:'手机', email:'邮箱', bio:'个人介绍', avatar:'头像' } },
  projects: { label: '精选作品', fields: { title:'项目名称', subtitle:'一句话介绍', category:'项目分类', image:'项目封面', githubUrl:'GitHub 仓库链接（选填）', demoUrl:'在线 Demo 链接（选填）', body:'项目详情' } },
  experiences: { label: '个人经历', fields: { title:'职位或经历名称', organization:'公司或组织', period:'起止时间', body:'经历详情' } },
  articles: { label: '文章', fields: { title:'文章标题', date:'日期', summary:'摘要', image:'文章封面（选填）', body:'正文' } },
}
const multiline = new Set(['bio', 'body', 'summary'])
const isImage = field => field === 'avatar' || field === 'image'

async function post(endpoint, body, headers) {
  const response = await fetch('/__portfolio/' + endpoint, { method:'POST', headers, body })
  const result = await response.json()
  if (!response.ok) throw Error(result.error || '保存失败，请重试。')
  return result
}

export default function Editor({ content, onSave, onClose }) {
  const [base] = useState(content)
  const [draft, setDraft] = useState(content)
  const [section, setSection] = useState('profile')
  const [index, setIndex] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [importWechatImages, setImportWechatImages] = useState(false)
  const dialog = useRef(null)
  const articleText = useRef(null)
  const isProfile = section === 'profile'
  const entry = isProfile ? draft.profile : draft[section][index]
  const dirty = JSON.stringify(draft) !== JSON.stringify(base)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function close() {
    if (!busy && (!dirty || window.confirm('放弃尚未保存的修改并关闭？'))) onClose()
  }

  function update(field, value) {
    setDraft(current => isProfile ? { ...current, profile:{ ...current.profile, [field]:value } } : {
      ...current, [section]:current[section].map((item, i) => i === index ? { ...item, [field]:value } : item)
    })
  }

  async function pasteArticle(event) {
    const data = event.clipboardData
    const html = data.getData('text/html')
    const files = Array.from(data.files).filter(file => file.type.startsWith('image/'))
    if (!html && !files.length) {
      setError('剪贴板里只有文字。图文请在公众号文章页面选中段落和图片后复制。')
      return
    }
    const parts = html ? clipboardParts(html) : [data.getData('text/plain')]
    if (!parts.some(part => typeof part !== 'string')) {
      if (!files.length) {
        setError('已按文字粘贴，剪贴板中没有配图。')
        return
      }
      files.forEach(file => parts.push({src:'', alt:'文章配图'}))
    }
    event.preventDefault()
    const {selectionStart:start, selectionEnd:end} = event.currentTarget
    setBusy(true)
    setError('')
    try {
      const result = await importArticlePaste(parts, files, post, { includeImages: importWechatImages })
      const body = entry.body || ''
      update('body', body.slice(0,start) + result.text + body.slice(end))
      if (result.skipped) setError(`正文已插入；${result.skipped} 张配图未导入，请用下方“在光标处插入配图”上传无水印原图。`)
      else if (result.failed) setError(`已插入 ${result.imported} 张图，另有 ${result.failed} 张未能导入，已在原位置标记。`)
      requestAnimationFrame(() => {
        articleText.current?.focus()
        articleText.current?.setSelectionRange(start + result.text.length, start + result.text.length)
      })
    } catch { setError('粘贴失败，请重新复制文章正文后再试。') }
    finally { setBusy(false) }
  }

  async function importFile(file, field) {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      if (isImage(field) || field === 'inlineImage') {
        const start = articleText.current?.selectionStart ?? 0
        const end = articleText.current?.selectionEnd ?? start
        if (file.size > 8 * 1024 * 1024) throw Error('请选择 8 MB 以内的图片。')
        const { url } = await post('image', file, { 'Content-Type':'application/octet-stream' })
        if (field === 'inlineImage') {
          const body = entry.body || ''
          const alt = file.name.replace(/\.[^.]+$/, '').replace(/[\[\]\r\n]/g, ' ').trim() || '文章配图'
          const illustration = `
![${alt}](${url})
`
          update('body', body.slice(0, start) + illustration + body.slice(end))
          requestAnimationFrame(() => {
            articleText.current?.focus()
            articleText.current?.setSelectionRange(start + illustration.length, start + illustration.length)
          })
        } else {
          update(field, url)
        }
      } else {
        if (file.size > 1024 * 1024) throw Error('请选择 1 MB 以内的文本文件。')
        update(field, await file.text())
      }
    } catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }

  function add() {
    const item = { id:crypto.randomUUID(), ...Object.fromEntries(Object.keys(sections[section].fields).map(k => [k, ''])) }
    if (section === 'articles') item.date = new Date().toLocaleDateString('sv-SE')
    setIndex(draft[section].length)
    setDraft({ ...draft, [section]:[...draft[section], item] })
    setError('')
  }

  function remove() {
    if (!window.confirm('从本次草稿中移除这条记录？')) return
    setDraft({ ...draft, [section]:draft[section].filter((_, i) => i !== index) })
    setIndex(Math.max(0, index - 1))
  }

  async function save() {
    setError('')
    for (const key of ['projects', 'experiences', 'articles']) {
      const empty = draft[key].findIndex(row => !row.title?.trim())
      if (empty >= 0) {
        setSection(key)
        setIndex(empty)
        return setError('请先填写这条记录的标题。')
      }
    }
    const invalidRepo = draft.projects.findIndex(project =>
      project.githubUrl?.trim() && !repositoryUrl(project.githubUrl))
    if (invalidRepo >= 0) {
      setSection('projects')
      setIndex(invalidRepo)
      return setError('请粘贴 GitHub 仓库地址，例如 https://github.com/用户名/项目名。')
    }
    setBusy(true)
    try {
      await post('content', JSON.stringify({ base, content:draft }), { 'Content-Type':'application/json' })
      onSave(draft)
      onClose()
    } catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }

  return <dialog ref={dialog} className="portfolio-editor" aria-labelledby="editor-title" onCancel={e => { e.preventDefault(); close() }}>
    <header><h2 id="editor-title">内容管理</h2><button type="button" onClick={close} disabled={busy} aria-label="关闭内容管理">关闭</button></header>
    <fieldset disabled={busy}>
      <nav aria-label="编辑分类">{Object.entries(sections).map(([key, config]) => <button type="button" key={key} aria-pressed={key === section} onClick={() => { setSection(key); setIndex(0); setError('') }}>{config.label}</button>)}</nav>
      {!isProfile && <div className="pe-records">
        {draft[section].length > 0 && <select aria-label="选择记录" value={index} onChange={e => setIndex(Number(e.target.value))}>{draft[section].map((item, i) => <option value={i} key={item.id ?? i}>{item.title || '未命名'}</option>)}</select>}
        <button onClick={add}>新增{sections[section].label === '精选作品' ? '作品' : sections[section].label.replace('个人','')}</button>
        {entry && <button className="pe-delete" onClick={remove}>移除</button>}
      </div>}
      {entry && <div className="pe-fields">{Object.entries(sections[section].fields).map(([key, label]) =>
        <div key={section+key} className={multiline.has(key) || isImage(key) || key === 'githubUrl' ? 'pe-wide' : ''}>
          {isImage(key) ? <><span>{label}</span><div className="pe-image">{entry[key] && <img src={entry[key]} alt={label + '预览'} />}<label>上传图片<input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={e => { importFile(e.target.files[0], key); e.target.value='' }} /></label>{entry[key] && <button onClick={() => update(key,'')}>移除图片</button>}</div></>
          : <><label htmlFor={'pe-'+key}>{label}</label>{multiline.has(key) ? <textarea onPaste={section === 'articles' && key === 'body' ? pasteArticle : undefined} placeholder={section === 'articles' && key === 'body' ? '在这里粘贴从公众号复制的图文正文' : undefined} ref={section === 'articles' && key === 'body' ? articleText : undefined} id={'pe-'+key} rows={key === 'body' ? 7 : 3} value={entry[key] ?? ''} onChange={e => update(key,e.target.value)} /> : <input id={'pe-'+key} placeholder={key === 'githubUrl' ? 'https://github.com/owner/repository' : undefined} type={key === 'date' ? 'date' : 'text'} value={entry[key] ?? ''} onChange={e => update(key,e.target.value)} />}</>}
          {section === 'articles' && key === 'body' && <>
            <label className="pe-import"><input type="checkbox" checked={importWechatImages} onChange={e => setImportWechatImages(e.target.checked)} /> 同时导入公众号配图（可能带水印）</label>
            <label className="pe-import">在光标处插入配图<input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={e => { importFile(e.target.files[0], 'inlineImage'); e.target.value='' }} /></label>
            {entry.body && <details className="pe-article-preview"><summary>预览图文</summary><div><ArticleBody text={entry.body}/></div></details>}
          </>}
          {key === 'body' && <label className="pe-import">从 TXT 或 Markdown 导入正文<input type="file" accept=".txt,.md,.markdown,text/plain,text/markdown" onChange={e => { importFile(e.target.files[0],key); e.target.value='' }} /></label>}
        </div>)}</div>}
    </fieldset>
    <footer>{error ? <p role="alert">{error}</p> : <span>{busy ? '正在处理…' : dirty ? '有修改待保存' : '保存在本地项目中'}</span>}<button disabled={busy || !dirty} onClick={save}>保存修改</button></footer>
  </dialog>
}
