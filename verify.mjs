import { existsSync, readdirSync, readFileSync } from 'node:fs'
import {dirname, join} from 'node:path'
import assert from 'node:assert/strict'
const pages = readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('index.html'))
assert(pages.length>=46,'매뉴얼 또는 사례 누락')
for (const path of pages) {
  const html=readFileSync('dist/'+path,'utf8')
  assert(!/\/Users\/|\/Volumes\/|BEGIN PRIVATE KEY|youtube_token|\.env\b|\.audit\//.test(html),path)
  assert(html.includes('rel="canonical"'),path)
  for(const [,href] of html.matchAll(/href="(\/longform-guide\/[^"?#]*)/g)){
    const local='dist/'+decodeURI(href.slice('/longform-guide/'.length))
    assert(existsSync(local),path+' > '+href)
  }
  for(const [,relative] of html.matchAll(/href="(\.\.?\/[^"#?]+)/g)){
    assert(existsSync(join('dist',dirname(path),relative)),path+' > '+relative)
  }
  if(path.startsWith('watch/')) assert(html.includes('VideoObject') && html.includes('youtube-nocookie.com/embed/'),path)
}
assert(existsSync('dist/pagefind/pagefind.js'))
assert(existsSync('dist/sitemap-index.xml'))
console.log(pages.length+' pages checked')
