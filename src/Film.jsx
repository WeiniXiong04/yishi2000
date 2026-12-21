import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { media } from './ui'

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
  const [visible, setVisible] = useState(true)
  const [paused, setPaused] = useState(false)
  const [needsTap, setNeedsTap] = useState(false)
  const [failed, fail] = useState(false)
  const shouldPlay = visible && !blocked && !paused
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const el = ref.current
    if (!shouldPlay) {
      el.pause()
      return
    }
    let active = true
    const start = () => {
      if (document.hidden) return
      el.defaultMuted = true
      el.muted = true
      el.play().catch((error) => {
        if (active && error.name !== 'AbortError' && el.paused)
          setNeedsTap(true)
      })
    }
    start()
    document.addEventListener('WeixinJSBridgeReady', start)
    document.addEventListener('visibilitychange', start)
    return () => {
      active = false
      document.removeEventListener('WeixinJSBridgeReady', start)
      document.removeEventListener('visibilitychange', start)
    }
  }, [shouldPlay, film])
  function togglePlayback() {
    if (ref.current.paused) {
      setPaused(false)
      ref.current.play().catch(() => setNeedsTap(true))
    } else {
      ref.current.pause()
      setPaused(true)
    }
  }
  const poster = media(film + '.webp')
  return (
    <>
      <div
        className="garden-loop"
        style={{ backgroundImage: 'url(' + poster + ')' }}
      >
        <video
          aria-hidden="true"
          autoPlay={shouldPlay}
          muted
          loop
          playsInline
          preload="auto"
          webkit-playsinline=""
          onPlaying={() => setNeedsTap(false)}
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
          aria-label={paused || needsTap ? '播放花园短片' : '暂停花园短片'}
          onClick={togglePlayback}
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
          {paused || needsTap ? (
            <Play size={15} fill="currentColor" />
          ) : (
            <Pause size={15} fill="currentColor" />
          )}
        </button>
      )}
    </>
  )
}
