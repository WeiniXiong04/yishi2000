import { useState, useEffect, useRef } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Play,
  MapPin,
  Plus,
  Phone,
} from 'lucide-react'
import { asset, media, Sheet } from './ui'
import { Aerial } from './Film'
import route from './route.json'
import './estate.css'

export const links = [
  ['story', '回乡的路'],
  ['building', '首座庄园'],
  ['design', '屋瓦之下'],
  ['gallery', '旅行与灵感'],
  ['commission', '庄园营造'],
  ['guide', '到访安沙'],
]
const num = (i) => String(i + 1).padStart(2, '0')
export const draws = [
  [
    'assembly',
    '屋瓦之下',
    '灰瓦、木架与土墙，围出一家人相聚的院子。模型依据平面图与施工照片推敲，尺寸为估算。',
  ],
  ['trace0', '屋架手稿', '在平面图上覆一层屋顶的线，看看雨水会从哪一边落下。'],
  ['trace60', '水边的种植', '沿着溪水画下树与草的疏密，给小径留出转弯的位置。'],
  [
    'trace1',
    '进园的尺度',
    '从门口走到水边，路宽、转角和石头的位置，都记在这一张手稿上。',
  ],
  [
    'mark',
    '家族的印记',
    '「一石」与「2000」用同一种笔画粗细写成。我们想让这个名字和家里的老屋一样，一代一代传下去。',
  ],
]
export const construction = [
  ['clearing', '清理场地'],
  ['frame', '搭起屋架'],
  ['mud', '抹土墙'],
  ['craft', '安放山石'],
  ['october', '炉边收面'],
  ['paving', '铺出小径'],
]
export const scenes = [
  ['eave', '檐下', '给一把椅子、一壶茶，留一下午的阴凉。'],
  ['wallwalk', '土色', '日头偏西，一面土墙从浅黄慢慢变成赤金。'],
  ['pond', '天光', '水渠很浅，装得下树梢和天空。小桥从倒影上走过。'],
  ['tea', '门前', '一家人坐下来喝茶，就是院子最好的用途。'],
  ['flowers', '花境', '石头之间，让花草自己找到落脚的地方。'],
  ['light', '入夜', '天色暗下来，门里的一盏灯把人领回家。'],
]
export const photos = [
  ...scenes,
  ...construction,
  ...draws,
  ['before', '旧院 · 2025 年 9 月'],
  ['wide', '新廊 · 2026 年 9 月'],
  ['crossing', '浅水上的桥'],
  ['path', '一石涌泉'],
  ['water', '水庭鸟瞰'],
]
export function Picture({ id, alt }) {
  if (id === 'mark')
    return (
      <div className="mark-study">
        <img src={media('/images/wordmark.svg')} alt="一石2000 字标" />
        <svg viewBox="0 0 456 180" aria-hidden="true">
          <g stroke="#867358" fill="none" strokeWidth=".7">
            <path d="M0 65H456M0 115H456M78 20V160M182 20V160M244 20V160" />
            {[279, 351, 423].map((x) => (
              <circle key={x} cx={x} cy={90} r={41} />
            ))}
            <circle cx="351" cy="90" r="89" />
          </g>
        </svg>
      </div>
    )
  return (
    <img
      loading="lazy"
      alt={alt}
      src={id.startsWith('trace') ? media('/images/' + id + '.svg') : asset(id)}
    />
  )
}
function zoom(show, id) {
  return () => show(photos.findIndex((p) => p[0] === id))
}
export function Header({ open }) {
  const [solid, set] = useState(false)
  useEffect(() => {
    const change = () => set(scrollY > 85)
    change()
    window.addEventListener('scroll', change, { passive: true })
    return () => window.removeEventListener('scroll', change)
  }, [])
  return (
    <header className={'mast ' + (solid ? 'solid' : '')}>
      <div>
        <button
          className="menubtn"
          aria-label="打开导航"
          onClick={() => open('menu')}
        >
          <i />
          <span>菜单</span>
        </button>
        <a className="wideLink" href="#commission">
          庄园营造
        </a>
      </div>
      <a className="word" href="#home" aria-label="一石首页">
        <img src={media('/images/wordmark.svg')} alt="一石2000" />
      </a>
      <div>
        <button className="reserve" onClick={() => open('notice')}>
          预约入园
          <ArrowUpRight size={15} />
        </button>
      </div>
    </header>
  )
}
function Watch({ open }) {
  return (
    <button className="watch" onClick={() => open('film')}>
      <i>
        <Play size={13} fill="currentColor" />
      </i>
      观看短片 <small>00:24</small>
    </button>
  )
}
function Hero({ open, blocked }) {
  return (
    <section id="home" className="opening">
      <Aerial blocked={blocked} />
      <div className="invitation">
        <div className="eyebrow">
          YSHI <b /> ANSHA
        </div>
        <h1>安沙乡土家园</h1>
        <Watch open={open} />
      </div>
      <div className="where">
        <MapPin size={15} />
        湖南 · 长沙县安沙镇
      </div>
      <a className="descend" aria-label="回乡的路" href="#story">
        <ArrowDown size={24} />
      </a>
    </section>
  )
}
function Label({ n, children }) {
  return (
    <div className="eyebrow">
      {n}
      <b />
      {children}
    </div>
  )
}
function Route() {
  return (
    <figure className="map">
      <svg
        viewBox="0 0 1000 1000"
        role="img"
        aria-label="长沙市区经绕城高速至安沙庄园路线示意图"
      >
        <image href={media('/images/ansha.svg')} width="1000" height="1000" />
        <path
          className="road"
          pathLength="1"
          d={route.route + route.last}
          stroke="#995034"
          strokeLinecap="round"
          fill="none"
          strokeWidth="8"
        />
        {[
          [182, 847, '长沙市区'],
          [620, 415, '绕城高速'],
          [822, 154, '安沙庄园'],
        ].map(([x, y, s], i) => (
          <g key={x}>
            <circle
              cx={x}
              cy={y}
              r={16}
              fill="#693d2b"
              stroke="#fff"
              strokeWidth={6}
            />
            <text
              textAnchor={i ? 'end' : 'start'}
              x={x + (i ? -30 : 30)}
              y={y + 12}
              stroke="#f8f5ea"
              strokeWidth={12}
              paintOrder="stroke"
              fill="#433e31"
              fontSize={37}
            >
              {s}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        路线示意 · 非导航　<a href="https://openfreemap.org/">OpenFreeMap</a> ·{' '}
        <a href="https://openmaptiles.org/">OpenMapTiles</a> ·{' '}
        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
      </figcaption>
    </figure>
  )
}
function Return({ open, show }) {
  return (
    <section id="story" className="folio">
      <div className="duo reveal">
        <div className="prose">
          <Label n="01">The road home</Label>
          <h2>
            你记得的故乡，
            <br />
            是什么模样？
          </h2>
          <p>
            我和父亲的答案，是一阵水声。沿着小路拐过弯，还没看见屋子，就先听见了水。
          </p>
          <p>
            我们父子都是设计师。在长沙北边的安沙，我们给一家人造了一座能一起慢慢变老的院子。它也是一石的第一座庄园。
          </p>
          <button className="linebtn" onClick={() => open('road')}>
            从长沙出发 <ArrowUpRight size={17} />
          </button>
        </div>
        <button className="photo portrait" onClick={zoom(show, 'water')}>
          <Picture id="water" alt="树冠与白墙之间的水庭" />
        </button>
      </div>
    </section>
  )
}
export function Arrival({ open, close }) {
  return (
    <Sheet className="arrival" title="回乡的路" close={close}>
      <div className="triptych">
        {[
          ['way', '绕城高速'],
          ['lane', '田间小路'],
          ['dusk', '暮色稻田'],
        ].map(([id, s]) => (
          <figure key={id}>
            <Picture id={id} alt={s} />
            <figcaption>{s}</figcaption>
          </figure>
        ))}
      </div>
      <div className="arrivalbody">
        <Route />
        <div>
          <h3>从长沙到安沙</h3>
          <p>
            下了高速，路变窄了。两边的楼房渐渐让给稻田。到鼎功桥村，顺着白墙走，水声就在前面。
          </p>
          <p>
            快递能送进村，进城也方便了。我们开始想，像我们这样想回乡长住的家庭，还会有多少？
          </p>
          <Watch open={open} />
        </div>
      </div>
    </Sheet>
  )
}
function Building({ show }) {
  const strip = useRef()
  const [at, set] = useState(0)
  const [atEnd, setEnd] = useState(false)
  function sync() {
    const s = strip.current
    setEnd(s.scrollLeft + s.clientWidth >= s.scrollWidth - 2)
    set(
      Math.round(
        s.scrollLeft / (s.children[1].offsetLeft - s.children[0].offsetLeft),
      ),
    )
  }
  useEffect(() => {
    const ro = new ResizeObserver(sync)
    ro.observe(strip.current)
    return () => ro.disconnect()
  }, [])
  function step(d) {
    const el = strip.current
    const x = el.children[1].offsetLeft - el.children[0].offsetLeft
    el.scrollTo({
      left: (at + d) * x,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }
  return (
    <section id="building" className="night">
      <div className="folio">
        <div className="journal reveal">
          <div>
            <Label n="02">The first estate</Label>
            <h2>院子，一年之间</h2>
          </div>
          <p>
            从清理老屋前的杂木，到木廊下有了阴凉，院子还在生长。我们盼着孩子们记住的，是小路的一道弯，土墙的触感，和门口那把喝茶的椅子。
          </p>
        </div>
        <div className="pair reveal">
          {photos.slice(-5, -3).map(([id, name]) => (
            <figure key={id}>
              <button className="photo" onClick={zoom(show, id)}>
                <Picture id={id} alt={name} />
              </button>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="railhead">
          <span>建造手记　 /　进行中</span>
          <div>
            <button
              aria-label="上一道工序"
              disabled={at === 0}
              onClick={() => step(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="下一道工序"
              disabled={atEnd}
              onClick={() => step(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="rail" ref={strip} onScroll={sync}>
          {construction.map(([id, name], i) => (
            <button key={id} onClick={zoom(show, id)}>
              <Picture id={id} alt={name} />
              <span>
                {num(i)}　{name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
function Design({ show }) {
  const [index, set] = useState(0)
  const [id, title, copy] = draws[index]
  return (
    <section id="design" className="folio duo design reveal">
      <button
        className="study"
        aria-label={'放大查看' + title}
        onClick={zoom(show, id)}
      >
        <div key={id}>
          <Picture id={id} alt={title} />
        </div>
        <Plus />
      </button>
      <div className="prose">
        <Label n="03">Architecture & identity</Label>
        <h2>{title}</h2>
        <p>{copy}</p>
        <div className="thumbs">
          {draws.map(([key, s], i) => (
            <button
              aria-label={s}
              aria-pressed={i === index}
              key={key}
              onClick={() => set(i)}
            >
              <Picture id={key} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
function Gallery({ show }) {
  return (
    <section id="gallery">
      <div className="folio">
        <div className="journal reveal">
          <div>
            <Label n="04">Inspiration</Label>
            <h2>从旅途带回来的</h2>
          </div>
          <p>
            一家人去斯里兰卡，看杰弗里·巴瓦与克里·希尔的作品。回来后常想起的，是屋檐伸出去的那一段，和水里的一方天空。在安沙，我们想把这样的奢侈带回日常，用脚下的泥土，造一处坐得住的阴凉。
          </p>
        </div>
        <div className="scenes">
          {scenes.slice(0, 3).map(([id, name, desc], i) => (
            <button
              className="reveal"
              key={id}
              onClick={zoom(show, id)}
              aria-label={'放大查看' + name}
            >
              <div className="photo">
                <Picture id={id} alt={desc} />
              </div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </button>
          ))}
        </div>
        <div className="center">
          <button className="linebtn" onClick={zoom(show, 'tea')}>
            安沙影集 <Plus size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
function Commission({ show, open }) {
  return (
    <section className="folio duo reveal" id="commission">
      <div className="prose">
        <Label n="05">The next estate</Label>
        <h2>下一座家园</h2>
        <p>
          你有一块熟悉的土地，或是一栋想留下的老屋。我们从一家人的日常和预算谈起，把房子和花园画在同一张图上，再和当地师傅一起，用手边的土、石和木头把它建起来。
        </p>
        <p>
          云南、衡山和张家界已有家庭和地方代表表达了初步意向。下一座庄园会有不同的模样，取决于那里的气候、材料和一家人的习惯。
        </p>
        <button className="linebtn" onClick={() => open('consult')}>
          委托设计与建造 <ArrowUpRight size={17} />
        </button>
      </div>
      <div className="twins">
        {photos.slice(-3, -1).map(([id, s]) => (
          <button className="photo" key={id} onClick={zoom(show, id)}>
            <Picture id={id} alt={s} />
          </button>
        ))}
      </div>
    </section>
  )
}
export function Enquiry({ close, consult }) {
  return (
    <Sheet
      title={consult ? '庄园营造咨询' : '预约到访安沙'}
      close={close}
      className="small enquiry"
    >
      <Picture
        id={consult ? 'farm' : 'wallwalk'}
        alt={consult ? '安沙周边的田地与水塘' : '安沙小径'}
      />
      <p>
        {consult
          ? '从房屋与花园的设计到现场营造，由同一支团队跟进。初次联系时，可以聊聊土地在哪里，家里有哪些人，老屋想留下什么，以及大致预算。'
          : '请通过一石小程序办理正式预约，或致电确认开放日期与入园安排。'}
      </p>
      <a className="linebtn" href="tel:18075190166">
        <Phone size={16} />
        180 7519 0166
      </a>
    </Sheet>
  )
}
export default function Estate({ open, show, blocked }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        }),
      { threshold: 0.06 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <Hero open={open} blocked={blocked} />
      <Return open={open} show={show} />
      <Building show={show} />
      <Design show={show} />
      <Gallery show={show} />
      <Commission show={show} open={open} />
    </>
  )
}
