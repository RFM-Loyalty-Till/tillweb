'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SkipBack, SkipForward } from 'lucide-react'
import { formatTimestamp, guidePath } from '@/lib/academy/format'
import { textAttrs, type AcademyLocale } from '@/lib/academy/i18n'
import type { AcademyStep } from '@/lib/academy/types'
import { useUi } from './locale'
import { setViewed } from './viewedStore'
import s from './academy.module.css'

/** The step that is on screen at a given time, or -1 during the opening title. */
function stepAt(steps: AcademyStep[], time: number): number {
  let index = -1
  for (let i = 0; i < steps.length; i += 1) {
    if (time + 0.05 >= steps[i].at) index = i
  }
  return index
}

/**
 * Skipping keeps a paused video paused, except before the first play: until then the
 * browser shows the poster, so a skip would look as if nothing happened.
 */
function keepsPlaying(video: HTMLVideoElement): boolean {
  return !video.paused || video.played.length === 0
}

/**
 * Arabic step titles name a button in Arabic and add the English label from the video the
 * first time: «الدفع» (Pay). The strip has one line. When it is too short for the title, the
 * English label is what gives way, so the instruction itself stays whole (see .stripSplit).
 */
function StripTitle({ prefix, text }: { prefix?: string; text: string }) {
  const gloss = /^(.*\S)\s+(\([\x20-\x7e]+\))$/.exec(text)
  if (!gloss) {
    return (
      <span className={s.stripTitle}>
        {prefix}
        {text}
      </span>
    )
  }
  return (
    <span className={`${s.stripTitle} ${s.stripSplit}`}>
      <span className={s.stripMain}>
        {prefix}
        {gloss[1]}
      </span>
      <span className={s.stripGloss} dir="ltr">
        {gloss[2]}
      </span>
    </span>
  )
}

/**
 * The video and its steps as one unit. The steps are the video's chapters: tapping one
 * plays from that point, and the step on screen is marked while the video plays.
 * The browser's own controls are used, so fullscreen and scrubbing work as people expect.
 */
export default function GuidePlayer({
  slug,
  title,
  src,
  poster,
  steps,
  next,
  lang,
}: {
  slug: string
  title: string
  src: string
  poster: string
  steps: AcademyStep[]
  next: { slug: string; title: string; lang?: AcademyLocale } | null
  /** Set when the title and steps are not in the page language. */
  lang?: AcademyLocale
}) {
  const ui = useUi()
  const t = ui.player
  const foreign = textAttrs(lang, ui.locale)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(-1)
  const [ended, setEnded] = useState(false)
  const [failed, setFailed] = useState(false)

  const seek = useCallback(
    (index: number, play: boolean) => {
      const video = videoRef.current
      const step = steps[index]
      if (!video || !step) return
      const jump = () => {
        try {
          video.currentTime = step.at
        } catch {
          // Not seekable yet; the video will start from the beginning.
        }
      }
      if (video.readyState >= 1) jump()
      else video.addEventListener('loadedmetadata', jump, { once: true })
      setActive(index)
      setEnded(false)
      // Called straight from the tap, so phones allow it.
      if (play) video.play().catch(() => {})
    },
    [steps],
  )

  // A link to "#step-4" (from search results) opens the video at that step.
  useEffect(() => {
    const fromHash = () => {
      const match = /^#step-(\d+)$/.exec(window.location.hash)
      if (!match) return
      const index = Number(match[1]) - 1
      if (index >= 0 && index < steps.length) seek(index, false)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [seek, steps.length])

  const onTime = () => {
    const video = videoRef.current
    if (!video || video.ended) return
    setActive(stepAt(steps, video.currentTime))
  }

  const previous = () => {
    const video = videoRef.current
    if (!video || active < 0) return
    // Like a music player: first back to the start of this step, then to the one before.
    const intoStep = video.currentTime - steps[active].at
    seek(intoStep > 2 || active === 0 ? active : active - 1, keepsPlaying(video))
  }
  const forward = () => {
    const video = videoRef.current
    if (!video) return
    seek(Math.min(active + 1, steps.length - 1), keepsPlaying(video))
  }

  const retry = () => {
    setFailed(false)
    videoRef.current?.load()
  }

  return (
    <div className={s.player}>
      <div className={s.stageCol}>
        <div className={s.stage}>
          <div className={s.videoBox}>
            {/* The picture and the browser's controls run left to right in every language. */}
            <video
              ref={videoRef}
              className={s.video}
              dir="ltr"
              controls
              playsInline
              preload="metadata"
              poster={poster}
              width={1920}
              height={1080}
              aria-label={t.videoLabel(title)}
              onTimeUpdate={onTime}
              onSeeked={onTime}
              onPlay={() => setEnded(false)}
              onEnded={() => {
                setEnded(true)
                setViewed(slug, true)
              }}
              onError={() => setFailed(true)}
            >
              <source src={src} type="video/mp4" onError={() => setFailed(true)} />
            </video>
            {failed && (
              <div className={s.videoError} role="alert">
                <p>{t.error}</p>
                <button type="button" className={s.btn} onClick={retry}>
                  {t.retry}
                </button>
              </div>
            )}
          </div>

          {/* Like the video's own controls, back and forward keep their sides in Arabic. */}
          <div className={s.strip} dir="ltr">
            <button
              type="button"
              className={s.stripBtn}
              onClick={previous}
              disabled={active < 0}
              aria-label={t.back}
            >
              <SkipBack aria-hidden="true" />
            </button>
            <p className={s.stripText} dir={ui.dir}>
              {ended ? (
                <>
                  <span className={s.stripCount}>{t.marked}</span>
                  <span className={s.stripTitle}>
                    {next ? (
                      <Link href={guidePath(next.slug, ui.locale)}>
                        {t.next}
                        <bdi {...textAttrs(next.lang, ui.locale)}>{next.title}</bdi>
                      </Link>
                    ) : (
                      t.last
                    )}
                  </span>
                </>
              ) : active >= 0 ? (
                <>
                  <span className={s.stripCount}>{t.stepOf(active + 1, steps.length)}</span>
                  {foreign || ui.dir === 'ltr' ? (
                    <span className={s.stripTitle} {...foreign}>
                      {steps[active].title}
                    </span>
                  ) : (
                    <StripTitle text={steps[active].title} />
                  )}
                </>
              ) : (
                <>
                  <span className={s.stripCount}>{t.idle(steps.length)}</span>
                  {foreign || ui.dir === 'ltr' ? (
                    <span className={s.stripTitle}>
                      {t.first}
                      <bdi {...foreign}>{steps[0]?.title ?? title}</bdi>
                    </span>
                  ) : (
                    <StripTitle prefix={t.first} text={steps[0]?.title ?? title} />
                  )}
                </>
              )}
            </p>
            <button
              type="button"
              className={s.stripBtn}
              onClick={forward}
              disabled={active >= steps.length - 1}
              aria-label={t.forward}
            >
              <SkipForward aria-hidden="true" />
            </button>
          </div>
        </div>
        {t.videoNote && <p className={s.videoNote}>{t.videoNote}</p>}
      </div>

      <section aria-labelledby="guide-steps">
        <div className={s.stepsHead}>
          <h2 id="guide-steps" className={s.h2}>
            {t.steps}
          </h2>
        </div>
        <p className={s.stepsHint}>{t.hint}</p>
        <ol className={s.stepList}>
          {steps.map((step, index) => (
            <li key={step.at} id={`step-${index + 1}`} className={s.step}>
              <button
                type="button"
                className={s.stepBtn}
                aria-current={index === active && !ended ? 'step' : undefined}
                onClick={() => seek(index, true)}
              >
                <span className={s.stepNum} aria-hidden="true">
                  {index + 1}
                </span>
                <span>
                  <span className={s.stepTitle} {...foreign}>
                    <span className={s.srOnly}>{t.stepPrefix(index + 1)}</span>
                    {step.title}
                  </span>
                  <span className={s.stepDetail} {...foreign}>
                    {step.detail}
                  </span>
                </span>
                <span className={s.stepTime}>
                  <span className={s.srOnly}>{t.playsFrom}</span>
                  <span dir="ltr">{formatTimestamp(step.at)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
