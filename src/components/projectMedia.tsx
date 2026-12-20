import React, { useEffect, useRef, useState } from "react"
import { Headphones, Play } from "lucide-react"

const demos = {
  hyperframes: {
    name: "HyperFrames",
    description:
      "HyperFrames launch film, from HTML to MP4 with a coding agent.",
    poster: "/media/projects/hyperframes.jpg",
    file: "/media/projects/hyperframes-launch",
    duration: "0:50",
    fallback: "https://x.com/HeyGen/status/2044827454460871072",
    style: "aspect-video max-h-80 bg-slate-100 dark:bg-slate-800",
  },
  earbrief: {
    name: "EarBrief",
    description: "EarBrief launch film, Keep up. Head out.",
    poster: "/media/projects/earbrief.png",
    file: "/media/projects/earbrief-film",
    duration: "0:20",
    fallback: "https://x.com/rames_jusso/status/2099890991025004654",
    style: "aspect-square max-h-72 bg-violet-100/60 dark:bg-violet-300/10",
  },
}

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
    <div className="relative overflow-hidden rounded-lg ring-1 ring-border focus-within:ring-2 focus-within:ring-teal-600 lg:self-center xl:self-start">
      <video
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
            <span className="inline-flex items-center gap-2 rounded-full bg-black/80 px-3 py-2 text-sm font-medium text-white group-hover:bg-black">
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
  const sample =
    "https://earbrief.com/sample/earbrief-tech-briefing-preview.mp3"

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
        {...props}
        className="w-full min-w-0"
        aria-label="EarBrief Daily sample"
      />
    </>
  )
}
