"use client";

import { useState } from "react";
import Image from "next/image";

interface YouTubeEmbedProps {
  videoId: string;
  posters: string[];
  title?: string;
}

export default function YouTubeEmbed({ videoId, posters, title = "Video" }: YouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (!loaded) {
    return (
      <button
        aria-label={"Phát video " + title}
        onClick={() => setLoaded(true)}
        className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-card-bg"
      >
        <span className="absolute inset-0 flex gap-1">
          {posters.map(src => (
            <span className="relative flex-1 overflow-hidden" key={src}>
              <Image
                src={src}
                sizes={posters.length > 1 ? "(max-width: 900px) 33vw, 300px" : "(max-width: 900px) 100vw, 900px"}
                alt=""
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </span>
          ))}
        </span>
        <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/20">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 transition-transform group-hover:scale-110">
            <svg className="ml-1 h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </button>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
