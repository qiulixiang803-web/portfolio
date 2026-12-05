export function repositoryUrl(value) {
  if (typeof value !== 'string') return ''
  const match = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-z\d-]+)\/([a-z\d_.-]+)\/?(?:[?#].*)?$/i.exec(value.trim())
  if (!match || ['.', '..'].includes(match[2])) return ''
  return `https://github.com/${match[1]}/${match[2]}`
}
