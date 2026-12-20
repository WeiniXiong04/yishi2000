import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Sheet, media } from './ui'

function useGardenFilm() {
  const [portrait, setPortrait] = useState(
    () => matchMedia('(orientation: portrait)').matches,
  )
  useEffect(() => {
    const mq = matchMedia('(orientation: portrait)')
    const update = () => setPortrait(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return portrait ? '/film/garden-portrait' : '/film/garden'
}

export function GardenLoop({ blocked }) {
  const film = useGardenFilm()
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [failed, fail] = useState(false)
  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(([e]) =>
      setVisible(e.isIntersecting),
    )
    observer.observe(el)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setPaused(mq.matches)
    mq.addEventListener('change', change)
    return () => {
      observer.disconnect()
      mq.removeEventListener('change', change)
    }
  }, [])
  useEffect(() => {
    const el = ref.current
    if (paused || blocked || !visible) {
      el.pause()
      return
    }
    el.play().catch((e) => {
      if (e.name !== 'AbortError') setPaused(true)
    })
  }, [paused, blocked, visible, film])
  const poster = media(film + '.webp')
  return (
    <>
      <div
        className="garden-loop"
        style={{ backgroundImage: 'url(' + poster + ')' }}
      >
        <video
          aria-hidden="true"
          muted
          loop
          playsInline
          preload="none"
          ref={ref}
          poster={poster}
          src={media(film + '.mp4')}
          onLoadedData={() => fail(false)}
          onError={() => fail(true)}
          onTimeUpdate={({ currentTarget: v }) => {
            if (v.duration) {
              v.closest('.opening').style.setProperty(
                '--played',
                v.currentTime / v.duration,
              )
            }
          }}
        />
      </div>
      {!failed && (
        <button
          className="motion"
          aria-label={paused ? '播放花园短片' : '暂停花园短片'}
          onClick={() => setPaused(!paused)}
        >
          <svg className="progress-ring" viewBox="0 0 46 46" aria-hidden="true">
            <circle
              cx="23"
              cy="23"
              r="22"
              fill="none"
              pathLength="1"
              stroke="currentColor"
            />
          </svg>
          {paused ? (
            <Play size={15} fill="currentColor" />
          ) : (
            <Pause size={15} fill="currentColor" />
          )}
        </button>
      )}
    </>
  )
}
export function Film({ close }) {
  const [film] = useState(() =>
    matchMedia('(orientation: portrait)').matches
      ? '/film/garden-portrait'
      : '/film/garden',
  )
  return (
    <Sheet className="viewer cinema" title="安沙花园 · 00:24" close={close}>
      <video
        aria-label="安沙花园实拍，白墙屋瓦、檐下花境、南院、池畔与石上清泉，无声短片"
        controls
        autoPlay
        playsInline
        muted
        poster={media(film + '.webp')}
        src={media(film + '.mp4')}
      />
    </Sheet>
  )
}
