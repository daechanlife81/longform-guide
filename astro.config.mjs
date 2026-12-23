import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import { sections } from './library.mjs'

export default defineConfig({
  site: 'https://daechanlife81.github.io',
  base: '/longform-guide/',
  integrations: [starlight({
    title: 'Longform',
    locales: { root: { label: '한국어', lang: 'ko' } },
    customCss: ['./src/manual.css'],
    sidebar: sections.map(([directory,label]) => ({ label, items:[{ autogenerate: { directory } }] })),
    components: { Head: './src/Head.astro' },
  })],
})
