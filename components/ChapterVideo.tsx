"use client";

import { useRef, useState } from "react";
import type { Project } from "@/types";

type ChapterVideoProps = {
  title: string;
  showcase: NonNullable<Project["showcase"]>;
};

function timeLabel(seconds: number) {
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export default function ChapterVideo({ title, showcase }: ChapterVideoProps) {
  const player = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(0);
  const chapters = showcase.chapters ?? [];

  function playFrom(seconds: number) {
    const video = player.current;
    if (!video) return;
    video.currentTime = seconds;
    const { top, bottom } = video.getBoundingClientRect();
    if (top < 80 || bottom > window.innerHeight) {
      video.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
    // The native controls stay available if the browser requires a second tap.
    void video.play().catch(() => video.focus());
  }

  return (
    <div className="bg-card-bg">
      <video
        ref={player}
        controls
        playsInline
        preload="metadata"
        aria-label={`Gameplay ${title}`}
        poster={showcase.poster}
        src={showcase.src}
        className="block aspect-video w-full bg-black object-contain"
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
      >
        {showcase.captions && (
          <track
            kind="captions"
            src={showcase.captions}
            srcLang="vi"
            label="Tiếng Việt"
            default={showcase.defaultCaptions}
          />
        )}
      </video>
      <div
        role="group"
        aria-label="Chọn đoạn video"
        className="grid grid-cols-2 gap-px border-t border-card-border bg-card-border sm:grid-cols-3 max-sm:[&>button:last-child:nth-child(odd)]:col-span-2"
      >
        {chapters.map(({ start, label }, index) => {
          const active = start <= current && current < (chapters[index + 1]?.start ?? Infinity);
          return (
            <button
              key={start}
              type="button"
              onClick={() => playFrom(start)}
              aria-current={active ? "time" : undefined}
              className="flex min-h-11 cursor-pointer items-center gap-2 bg-card-bg px-3 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-background-2 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[var(--accent)] aria-[current=time]:bg-background-2 sm:gap-4 sm:px-5 sm:text-sm"
            >
              <span className={`font-mono tabular-nums ${active ? "accent-text" : "text-muted"}`}>
                {timeLabel(start)}
              </span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
