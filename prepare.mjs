import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { sections, videos } from './library.mjs'

const root = 'src/content/docs'
rmSync(root, { recursive: true, force: true })
for (const [group] of sections) {
  mkdirSync(root+'/'+group, { recursive: true })
  const pages = readFileSync('book/'+group+'.md','utf8').trim().split(/^# /m).slice(1)
  if (pages.length < 4) throw Error('원고 누락 '+group)
  for (const [index,page] of pages.entries()) {
    const [heading,desc,...body] = page.trim().split('\n')
    const [slug,...words] = heading.split(' ')
    const title = words.join(' ') || videos[slug]?.[2]
    if (!/^[a-z-]+$/.test(slug) || !title || !desc) throw Error(heading)
    const meta = {title, description:desc, sidebar:{ order:index+1 }}
    const front = Object.entries(meta).map(([key,v])=>key+': '+JSON.stringify(v)).join('\n')
    const movie = group==='watch' ? videos[slug][0] : null
    const player = movie ? '<iframe class="player" loading="lazy" title="'+title+'" src="https://www.youtube-nocookie.com/embed/'+movie+'" allowfullscreen></iframe>\n\n[YouTube에서 보기](https://youtu.be/'+movie+')\n\n' : ''
    writeFileSync(root+'/'+group+'/'+slug+'.md','---\n'+front+'\n---\n\n'+player+desc+'\n\n'+body.join('\n')+'\n', {flag:'wx'})
  }
}
