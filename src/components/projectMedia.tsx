import { useEffect, useRef, useState } from "react"
import { Headphones, Play } from "lucide-react"

import { demos, sample } from "@/lib/demos"

function usePlayer<T extends HTMLMediaElement>() {
  const ref = useRef<T>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  // Keep keyboard focus on the controls that replace the play button.
  useEffect(() => {
    if (started) ref.current?.focus({ preventScroll: true })
  }, [started])

  async function start(src?: string) {
    const player = ref.current
    if (!player) return
    if (src) player.src = src
    try {
      await player.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setFailed(true)
      }
    }
  }

  return {
    start,
    failed,
    props: {
      ref,
      preload: "none" as const,
      controls: started,
      onPlay: () => setStarted(true),
      onError: () => setFailed(true),
    },
  }
}

export function ProjectVideo({ project }: { project: keyof typeof demos }) {
  const demo = demos[project]
  const { start, failed, props } = usePlayer<HTMLVideoElement>()

  return (
    <div className="relative overflow-hidden project-player">
      <video
        data-project-media={project}
        {...props}
        src={demo.file + ".mp4"}
        poster={demo.poster}
        aria-label={demo.description}
        playsInline
        className={`w-full object-contain ${demo.style}`}
      >
        <track
          kind="captions"
          label="English"
          srcLang="en"
          src={demo.file + ".vtt"}
        />
      </video>
      {failed ? (
        <a
          className="absolute inset-0 grid place-items-center bg-black/80 px-4 text-center text-white underline"
          href={demo.fallback}
        >
          Video unavailable. Watch on X
        </a>
      ) : (
        !props.controls && (
          <button
            type="button"
            aria-label={`Watch the ${demo.name} film (${demo.duration})`}
            className="group absolute inset-0 flex cursor-pointer items-end justify-start p-3"
            onClick={() => start()}
          >
            <span className="inline-flex items-center gap-2 rounded-md bg-black/85 px-3 py-2 font-mono text-sm font-medium text-white group-hover:bg-black">
              <Play aria-hidden="true" size={14} fill="currentColor" />
              Watch film
              <span className="text-xs tabular-nums text-white/80">
                {demo.duration}
              </span>
            </span>
          </button>
        )
      )}
    </div>
  )
}

export function EarBriefSample({ className }: { className: string }) {
  const { start, failed, props } = usePlayer<HTMLAudioElement>()
  if (failed) {
    return (
      <a className={className} href="https://earbrief.com/#sample">
        Listen on EarBrief
      </a>
    )
  }

  return (
    <>
      {!props.controls && (
        <button
          type="button"
          className={className}
          onClick={() => start(sample)}
        >
          <Headphones size={19} aria-hidden="true" />
          Play sample
        </button>
      )}
      <audio
        data-project-media="sample"
        {...props}
        className="w-full min-w-0"
        aria-label="EarBrief Daily sample"
      />
    </>
  )
}
