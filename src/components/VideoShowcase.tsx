import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n/useLanguage'

// Short vertical clip of the shop. It starts muted and only plays while visible,
// so it does not compete with the page. With reduced motion it stays paused.
export default function VideoShowcase() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduce) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => setPlaying(false))
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reduce])

  function toggle() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }

  return (
    <section id="video" aria-labelledby="video-titulo" className="bg-cream py-24 text-chocolate">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="max-w-md">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-brand">{t.video.eyebrow}</p>
          <h2 id="video-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            {t.video.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-chocolate/80">{t.video.body}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[300px] overflow-hidden rounded-3xl bg-chocolate shadow-xl">
          <video
            ref={videoRef}
            src="/videos/tienda-showcase.mp4"
            poster="/images/video/tienda-poster.jpg"
            aria-label={t.video.label}
            muted
            loop
            playsInline
            preload="metadata"
            controls={reduce === true}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="block aspect-[9/16] w-full object-cover"
          >
            {t.video.unsupported}
          </video>
          {!reduce && (
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t.video.pause : t.video.play}
              className="absolute bottom-3 right-3 rounded-full bg-black/55 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {playing ? t.video.pause : t.video.play}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
