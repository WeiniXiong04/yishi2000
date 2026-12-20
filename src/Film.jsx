import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Sheet, media } from './ui'

// Keep decorative motion separate from the visitor-controlled short film.
export function Aerial({ blocked }) {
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
    el.playbackRate = 0.68
    el.play().catch((e) => {
      if (e.name !== 'AbortError') setPaused(true)
    })
  }, [paused, blocked, visible])
  const poster = media('/film/roof.webp')
  return (
    <>
      <div
        className="aerial"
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
          src={media('/film/roof.mp4')}
          onError={() => fail(true)}
          onTimeUpdate={({ currentTarget: v }) => {
            if (v.duration) {
              v.style.opacity = Math.min(1, (v.duration - v.currentTime) * 1.5)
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
          aria-label={paused ? '播放航拍' : '暂停航拍'}
          onClick={() => setPaused(!paused)}
        >
          <svg className="ring" viewBox="0 0 46 46" aria-hidden="true">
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
  return (
    <Sheet className="viewer cinema" title="从长沙到安沙" close={close}>
      <video
        aria-label="沿途稻田、老屋初访、清理场地和建造中的庄园，无声短片"
        controls
        autoPlay
        playsInline
        muted
        src={media('/film/journey.mp4')}
      />
    </Sheet>
  )
}
