import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Share2,
  MapPin,
  Phone,
  Clock3,
  Copy,
  Check,
} from 'lucide-react'
import { Sheet, media, Action } from './ui'
import venue from './venue.json'
import './style.css'

import Estate, { Header, Picture, links, photos, Enquiry } from './Estate'
import { Film } from './Film'
const reserve = '预约入园'
function Arrows({ step }) {
  return (
    <div className="flex gap-3">
      <button className="circle" aria-label="上一张" onClick={() => step(-1)}>
        <ArrowLeft size={22} />
      </button>
      <button className="circle" aria-label="下一张" onClick={() => step(1)}>
        <ArrowRight size={22} />
      </button>
    </div>
  )
}
const count = (n) => String(n).padStart(2, '0')
function useSwipe(step) {
  const start = useRef(null)
  return {
    onTouchStart: (e) => {
      start.current = e.touches[0]
    },
    onTouchEnd: (e) => {
      const last = e.changedTouches[0],
        first = start.current
      if (!first) return
      const x = first.clientX - last.clientX
      if (
        Math.abs(x) > 50 &&
        Math.abs(x) > Math.abs(first.clientY - last.clientY)
      )
        step(x > 0 ? 1 : -1)
    },
  }
}
function Tag({ children }) {
  return <div className="tag">{children}</div>
}
function Viewer({ index, set, close }) {
  const step = (d) => set((index + d + photos.length) % photos.length)
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [index])
  const [id, name, alt] = photos[index]
  return (
    <Sheet
      className="viewer"
      title={name + '　' + count(index + 1) + ' / ' + count(photos.length)}
      close={close}
    >
      <div {...useSwipe(step)}>
        <Picture id={id} alt={alt || name} />
      </div>
      <Arrows step={step} />
    </Sheet>
  )
}
function Guide({ open }) {
  return (
    <section className="guide" id="guide">
      <div className="wrap section guide-grid">
        <div>
          <Tag>VISIT ANSHA</Tag>
          <h2>到访安沙</h2>
          <div className="meta">
            <Clock3 />
            {venue.opening_hours}
          </div>
          <div className="meta">
            <MapPin />
            {venue.location}
          </div>
          <a className="meta" href="tel:18075190166">
            <Phone />
            180 7519 0166
          </a>
          <Action onClick={() => open('notice')}>
            <CalendarDays size={19} />
            {reserve}
          </Action>
        </div>
        <div className="rules">
          {[
            [
              '预约须知',
              '请通过一石小程序预约，出发前与园方确认开放时间。园区不接待未满 15 岁的访客，请勿携带宠物。团体活动和商业拍摄请提前联系园方。',
            ],
            ['体验与活动', venue.functions],
            ['游览须知', venue.notice_text],
            ['免责通告', venue.disclaimer],
          ].map(([title, content], i) => (
            <details key={title} open={i === 0}>
              <summary>
                {title}
                <ChevronDown size={20} />
              </summary>
              <p className="whitespace-pre-line">{content}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
function Footer({ open }) {
  return (
    <footer id="about">
      <div className="wrap">
        <div className="foot-main">
          <div>
            <img
              className="logo"
              src={media('/images/wordmark.svg')}
              alt="一石2000"
            />
            <p>一石 · 乡土家园</p>
          </div>
          <div>
            <h3>关于一石</h3>
            <p>{venue.location}</p>
            <a href="tel:18075190166">联系客服　180 7519 0166</a>
          </div>
          <button className="text-link" onClick={() => open('consult')}>
            设计咨询
            <ArrowUpRight />
          </button>
          <a className="circle" aria-label="回到顶部" href="#home">
            <ArrowUp />
          </a>
        </div>
        <div className="foot-base">
          <span>© 一石2000　YSHI</span>
          <a href="#home">安沙乡土家园</a>
        </div>
      </div>
    </footer>
  )
}
function Share({ close }) {
  const [copied, set] = useState(false)
  const url = new URL('./', location.href).href
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: '安沙乡土家园', url })
      else {
        await navigator.clipboard.writeText(url)
        set(true)
      }
    } catch (e) {
      if (e.name !== 'AbortError') set('manual')
    }
  }
  return (
    <Sheet className="small" title="分享花园" close={close}>
      <img className="w-full" src={media('/images/share.jpg')} alt="一石2000" />
      <h3 className="mt-5">安沙乡土家园</h3>

      <Action onClick={share} className="w-full">
        {copied === true ? (
          <>
            <Check />
            链接已复制
          </>
        ) : navigator.share ? (
          '分享'
        ) : (
          <>
            <Copy size={17} />
            复制链接
          </>
        )}
      </Action>
      {copied === 'manual' && (
        <input
          aria-label="预览链接"
          value={url}
          readOnly
          onFocus={(e) => e.target.select()}
        />
      )}
    </Sheet>
  )
}
function App() {
  const [view, open] = useState(''),
    [photo, setPhoto] = useState(null)
  const close = () => open('')
  return (
    <>
      <Header open={open} />
      <main>
        <Estate
          open={open}
          show={setPhoto}
          blocked={!!view || photo !== null}
        />
        <Guide open={open} />
      </main>
      <Footer open={open} />
      {photo !== null && (
        <Viewer index={photo} set={setPhoto} close={() => setPhoto(null)} />
      )}
      {view === 'film' ? (
        <Film close={close} />
      ) : ['consult', 'notice', 'event'].includes(view) ? (
        <Enquiry close={close} type={view} />
      ) : view === 'menu' ? (
        <Sheet title="一石2000" close={close} className="mobile-links">
          {links.map(([key, text]) => (
            <a key={key} href={'#' + key} onClick={close}>
              {text}
              <ArrowUpRight size={18} />
            </a>
          ))}

          <button onClick={() => open('share')}>
            分享花园
            <Share2 size={18} />
          </button>
          <Action onClick={() => open('notice')}>{reserve}</Action>
        </Sheet>
      ) : view === 'share' ? (
        <Share close={close} />
      ) : null}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
