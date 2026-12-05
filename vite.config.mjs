import { defineConfig } from 'vite'
import { randomUUID } from 'node:crypto'
import { readFile, writeFile, rename, mkdir, unlink } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const publicDir = fileURLToPath(new URL('./public/', import.meta.url))
const contentFile = path.join(publicDir, 'content.json')
const loopback = new Set(['localhost', '127.0.0.1', '[::1]'])
const peers = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1'])

function fail(status, message) {
  return Object.assign(new Error(message), { status })
}

async function readBody(req, limit) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw fail(413, '文件太大，请缩小后重试。')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

function imageExtension(data) {
  if (data.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png'
  if (data[0] === 255 && data[1] === 216 && data[2] === 255) return 'jpg'
  if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') return 'webp'
  if (['GIF87a','GIF89a'].includes(data.toString('ascii', 0, 6))) return 'gif'
  throw fail(415, '请选择 JPG、PNG 或 WebP 图片。')
}

async function readWechatImage(req) {
  const { url } = JSON.parse((await readBody(req, 16384)).toString())
  const source = new URL(url)
  const hosts = ['mmbiz.qpic.cn','mmbiz.qlogo.cn','wx.qlogo.cn']
  if (!hosts.includes(source.hostname) || !['https:', 'http:'].includes(source.protocol) ||
      source.port || source.username || source.password) {
    throw fail(400, '该地址不是公众号图片地址。')
  }
  source.protocol = 'https:'
  const response = await fetch(source, {redirect:'error', signal:AbortSignal.timeout(12000),
    headers:{Referer:'https://mp.weixin.qq.com/'}})
  if (!response.ok || !response.body) throw fail(422, '微信图片暂时无法读取。')
  return readBody(response.body, 8 * 1024 * 1024)
}

function validContent(value) {
  return value && typeof value.profile === 'object' && value.profile !== null &&
    ['projects', 'experiences', 'articles'].every(key => Array.isArray(value[key]) &&
      value[key].every(item => item && typeof item.title === 'string' && item.title.trim()))
}

function editorApi() {
  let pending = Promise.resolve()
  return {
    name: 'local-portfolio-editor',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const endpoint = req.url?.split('?')[0]
        const upload = /^\/uploads\/([a-f0-9-]{36}\.(png|jpg|webp|gif))$/.exec(endpoint)
        if (upload && (req.method === 'GET' || req.method === 'HEAD')) {
          try {
            const bytes = await readFile(path.join(publicDir, 'uploads', upload[1]))
            res.writeHead(200, { 'Content-Type':'image/' + (upload[2] === 'jpg' ? 'jpeg' : upload[2]),
              'Content-Length':bytes.length, 'Cache-Control':'public, max-age=31536000, immutable' })
            return res.end(req.method === 'HEAD' ? undefined : bytes)
          } catch { res.writeHead(404); return res.end() }
        }
        if (!['/__portfolio/content', '/__portfolio/image', '/__portfolio/wechat-image'].includes(endpoint)) return next()
        const send = (status, body) => {
          res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
          res.end(JSON.stringify(body))
        }
        try {
          const origin = req.headers.origin && new URL(req.headers.origin)
          if (!peers.has(req.socket.remoteAddress) || !origin || !loopback.has(origin.hostname) ||
              origin.host !== req.headers.host || !['http:', 'https:'].includes(origin.protocol)) {
            throw fail(403, '请从本机预览地址打开编辑器。')
          }
          if (req.method !== 'POST') throw fail(405, '不支持此请求方式。')
          if (endpoint !== '/__portfolio/content') {
            const image = endpoint.endsWith('/wechat-image') ? await readWechatImage(req) : await readBody(req, 8 * 1024 * 1024)
            const filename = randomUUID() + '.' + imageExtension(image)
            const folder = path.join(publicDir, 'uploads')
            await mkdir(folder, { recursive: true })
            await writeFile(path.join(folder, filename), image, { flag: 'wx' })
            return send(201, { url: './uploads/' + filename })
          }
          const { base, content } = JSON.parse((await readBody(req, 16 * 1024 * 1024)).toString())
          if (!validContent(content)) throw fail(400, '请填写每条记录的标题。')
          const save = pending.then(async () => {
            const current = JSON.parse(await readFile(contentFile, 'utf8'))
            if (JSON.stringify(current) !== JSON.stringify(base)) throw fail(409, '内容已在其他窗口修改，请保留草稿并刷新页面后重试。')
            const temp = path.join(publicDir, '.' + randomUUID() + '.tmp')
            try {
              await writeFile(temp, JSON.stringify(content, null, 2) + '\n')
              await rename(temp, contentFile)
            } finally {
              await unlink(temp).catch(() => {})
            }
          })
          pending = save.catch(() => {})
          await save
          send(200, { saved: true })
        } catch (error) {
          send(error.status || 400, { error: error.status ? error.message : '保存失败，请检查内容文件和本地开发服务器。' })
        }
      })
    },
    handleHotUpdate({ file }) {
      if (file.startsWith(publicDir) && (file === contentFile || file.includes('/uploads/') || file.endsWith('.tmp'))) return []
    }
  }
}

export default defineConfig({
  base: './',
  server: { host: '127.0.0.1', watch: { ignored: ['**/public/uploads/**', '**/public/content.json', '**/public/.*.tmp'] } },
  plugins: [editorApi()]
})
