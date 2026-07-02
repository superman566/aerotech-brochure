import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Aerotech Brochure',
  description: '知识分享站点',
  lang: 'zh-CN',
  base: '/aerotech-brochure/',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com' }
    ],
    search: {
      provider: 'local'
    }
  }
})
