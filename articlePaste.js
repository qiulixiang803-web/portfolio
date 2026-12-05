const blockTags = new Set('ADDRESS ARTICLE ASIDE BLOCKQUOTE DIV FIGCAPTION FIGURE FOOTER H1 H2 H3 H4 H5 H6 HEADER HR LI MAIN OL P PRE SECTION TABLE TR UL'.split(' '))

export function clipboardParts(html) {
  const template = document.createElement('template')
  template.innerHTML = html
  const root = template.content.querySelector('#js_content') || template.content
  const parts = []
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      parts.push(node.textContent.replace(/\s+/g, ' '))
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return
    if (node.matches('script,style,noscript,iframe,template,[hidden]')) return
    if (node.tagName === 'IMG') {
      const src = node.getAttribute('data-src') || node.getAttribute('data-original') || node.getAttribute('src') || ''
      parts.push({src, alt:(node.getAttribute('alt') || '文章配图').replace(/[\[\]\r\n]/g,' ')})
      return
    }
    if (node.tagName === 'BR') { parts.push('\n'); return }
    const block = blockTags.has(node.tagName)
    if (block) parts.push('\n')
    node.childNodes.forEach(visit)
    if (block) parts.push('\n')
  }
  root.childNodes.forEach(visit)
  return parts
}

export async function importArticlePaste(parts, files, post, { includeImages = false } = {}) {
  const output = [], cache = new Map()
  let imported = 0, failed = 0, skipped = 0, fileIndex = 0
  for (const part of parts) {
    if (typeof part === 'string') { output.push(part); continue }
    if (!includeImages) {
      skipped++
      output.push(`\n〔配图：${part.alt}，请用下方“在光标处插入配图”上传原图〕\n`)
      continue
    }
    let source = part.src
    const file = (!source || /^(file|blob|cid):/i.test(source)) ? files[fileIndex++] : undefined
    try {
      const key = file || source
      if (!cache.has(key)) {
        let result
        if (file || /^data:image\/(?:png|jpeg|webp|gif);base64,/i.test(source)) {
          const blob = file || await (await fetch(source)).blob()
          result = await post('image', blob, {'Content-Type':'application/octet-stream'})
        } else {
          if (source.startsWith('//')) source = 'https:' + source
          result = await post('wechat-image', JSON.stringify({url:source}), {'Content-Type':'application/json'})
        }
        cache.set(key, result.url)
      }
      output.push(`\n![${part.alt}](${cache.get(key)})\n`)
      imported++
    } catch {
      failed++
      output.push(`\n〔配图未导入：${part.alt}${/^https?:\/\//i.test(source) ? ' '+source : ''}〕\n`)
    }
  }
  return {text:output.join('').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim(), imported, failed, skipped}
}
