import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The domestic server serves the page at / and its files at /yishi2000/.
// Keep the filing link readable even when JS or the media have not loaded.
function domesticHomepage() {
  let domestic = false
  return {
    name: 'xyishi-homepage',
    apply: 'build',
    configResolved(config) {
      domestic = config.base === '/yishi2000/'
    },
    transformIndexHtml(html) {
      if (!domestic) return html
      const filing = `<div style="background:#203023;color:#efece0;text-align:center;font:13px/1.8 system-ui,sans-serif;padding:0 12px calc(20px + env(safe-area-inset-bottom))">
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" style="color:inherit;display:inline-block;padding:8px 0">湘ICP备18016748号-2</a>
    </div>`
      return html
        .replace(
          'https://weinixiong04.github.io/yishi2000/images/share.jpg',
          'https://xyishi.cn/yishi2000/images/share.jpg',
        )
        .replace(
          'https://weinixiong04.github.io/yishi2000/',
          'https://xyishi.cn/',
        )
        .replace('</body>', filing + '\n  </body>')
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), domesticHomepage()],
})
