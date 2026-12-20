import { useState, useEffect } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Play,
  MapPin,
  Plus,
  Phone,
} from 'lucide-react'
import { asset, media, Sheet } from './ui'
import { GardenLoop } from './Film'
import './estate.css'

export const links = [
  ['commission', '庄园与庭院设计'],
  ['gallery', '安沙花园实景'],
  ['events', '花园体验与包场'],
  ['guide', '到访预约'],
]
const scenes = [
  ['pond', '水庭', '一座小桥贴着水面，白墙和树梢倒映在池中。'],
  ['flowers', '花境', '沿着石径，低矮的花草从山石之间探出来。'],
  ['wallwalk', '林间小径', '小径沿土墙伸向竹林，午后的树影落在墙上。'],
]
export const photos = [
  ...scenes,
  ['path', '石上涌泉'],
  ['crossing', '浅水上的桥'],
  ['stones', '南院苔石'],
  ['wall', '枝影'],
  ['tea', '檐下茶席'],
  ['light', '夜灯'],
  ['water', '水庭鸟瞰'],
]
export function Picture({ id, alt }) {
  return <img loading="lazy" alt={alt} src={asset(id)} />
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
          设计服务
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
      观看花园短片 <small>00:24</small>
    </button>
  )
}
function Hero({ open, blocked }) {
  return (
    <section id="home" className="opening">
      <GardenLoop blocked={blocked} />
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
      <a className="descend" aria-label="了解庄园与庭院设计" href="#commission">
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
function Commission({ show, open }) {
  return (
    <section className="folio duo reveal" id="commission">
      <div className="prose">
        <Label n="01">Garden design</Label>
        <h2>庄园与庭院设计</h2>
        <p>
          一石为乡村住宅和私家庭院提供定制设计。整座庄园可以从房屋布局、庭院分区一起规划，也可以单独委托我们设计一座花园。
        </p>
        <p>
          从客厅望出去能看见什么，家人在哪里喝茶，雨天怎样从屋檐下走到水边，这些日常决定了廊道、花木和水景的位置。
        </p>
        <button className="linebtn" onClick={() => open('consult')}>
          咨询花园设计 <ArrowUpRight size={17} />
        </button>
      </div>
      <button className="photo portrait" onClick={zoom(show, 'water')}>
        <Picture id="water" alt="从树冠上方向下看安沙花园的白墙、步道与水庭" />
      </button>
    </section>
  )
}
function Gallery({ show }) {
  return (
    <section id="gallery">
      <div className="folio">
        <div className="journal reveal">
          <div>
            <Label n="02">Ansha garden</Label>
            <h2>安沙花园实景</h2>
          </div>
          <p>
            在长沙县安沙镇，沿着水庭走过小桥，穿过花境，一条小径通向竹林。暮色里，檐下亮起一盏灯。
          </p>
        </div>
        <div className="scenes">
          {scenes.map(([id, name, desc]) => (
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
          <button className="linebtn" onClick={zoom(show, 'pond')}>
            查看全部 {photos.length} 张实景 <Plus size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
function Events({ show, open }) {
  return (
    <section className="folio duo reveal" id="events">
      <div className="twins">
        {['tea', 'light'].map((id) => (
          <button className="photo" key={id} onClick={zoom(show, id)}>
            <Picture id={id} alt={photos.find(([key]) => key === id)[1]} />
          </button>
        ))}
      </div>
      <div className="prose">
        <Label n="03">Private gatherings</Label>
        <h2>花园体验与包场</h2>
        <p>
          想和家人朋友共度一个下午，可以预约面包窑手作、乡村厨房或垂钓。一个人来，也可以在园中静坐、散步、拍照。
        </p>
        <p>
          花园也接受生日宴会、企业团建、小型音乐会和节目录制等场地预约。请提前告知日期、人数和活动内容，方便我们确认场地安排。
        </p>
        <button className="linebtn" onClick={() => open('event')}>
          咨询场地与档期 <ArrowUpRight size={17} />
        </button>
      </div>
    </section>
  )
}
const enquiries = {
  consult: [
    '庄园与庭院设计咨询',
    'path',
    '石泉与园路',
    '欢迎带着场地照片与我们聊聊。请告诉我们项目所在地、大致面积、希望保留的树木或房屋，以及您想在花园里做的事。',
  ],
  event: [
    '花园体验与包场预约',
    'flowers',
    '安沙花境',
    '请致电说明活动类型、日期、时长与人数。如有餐饮、布置或拍摄需求，请一并告知。档期与费用由园方确认。',
  ],
  notice: [
    '预约到访安沙',
    'wallwalk',
    '安沙小径',
    '请通过一石小程序预约，或致电确认开放日期与入园安排。园区位于长沙县安沙镇鼎功桥村，不接待未满 15 岁的访客，请勿携带宠物。',
  ],
}
export function Enquiry({ close, type }) {
  const [title, id, alt, copy] = enquiries[type]
  return (
    <Sheet title={title} close={close} className="small enquiry">
      <Picture id={id} alt={alt} />
      <p>{copy}</p>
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
      <Commission show={show} open={open} />
      <Gallery show={show} />
      <Events show={show} open={open} />
    </>
  )
}
