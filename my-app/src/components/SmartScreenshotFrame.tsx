"use client"

import { useState } from "react"

type Orientation = "portrait" | "landscape" | "unknown"

type SmartScreenshotFrameProps = {
  screenshotUrl: string | null
  appName: string
  angle: number
  variantLabel: string
}

function optimizeCloudinaryUrl(url: string) {
  if (!url.includes("/upload/")) return url

  return url.replace(
    "/upload/",
    "/upload/f_auto,q_auto,w_900/"
  )
}

export default function SmartScreenshotFrame({
  screenshotUrl,
  appName,
  angle,
  variantLabel,
}: SmartScreenshotFrameProps) {
  const [orientation, setOrientation] = useState<Orientation>("unknown")

  const isPortrait = orientation === "portrait"
  const isLandscape = orientation === "landscape"

  const scale =
    angle >= 20
      ? isPortrait
        ? 0.92
        : 0.84
      : angle >= 10
        ? isPortrait
          ? 0.96
          : 0.9
        : 1

  return (
    <div className="relative flex h-full min-h-0 items-center justify-center overflow-visible">
      <div
        className={[
          "relative flex items-center justify-center bg-white p-2 shadow-2xl shadow-black/40",
          isPortrait
            ? "h-[76%] max-h-[640px] aspect-[9/16] rounded-[34px] border-[12px] border-white"
            : "",
          isLandscape
            ? "w-[88%] max-w-[780px] aspect-video rounded-[28px] border-[10px] border-white"
            : "",
          orientation === "unknown"
            ? "h-[72%] aspect-[9/16] rounded-[34px] border-[12px] border-white"
            : "",
        ].join(" ")}
        style={{
          transform: `rotate(${angle}deg) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {screenshotUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={optimizeCloudinaryUrl(screenshotUrl)}
            alt={`${appName} uploaded screenshot`}
            onLoad={(e) => {
              const img = e.currentTarget
              setOrientation(
                img.naturalHeight > img.naturalWidth
                  ? "portrait"
                  : "landscape"
              )
            }}
            className="h-full w-full rounded-[20px] object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-[20px] bg-slate-200 text-sm font-bold text-slate-500">
            Uploaded screenshot preview
          </div>
        )}
      </div>

      <div className="absolute bottom-4 left-8 rounded-2xl border border-white/10 bg-slate-950/90 px-5 py-3 shadow-xl backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
          {appName}
        </p>
        <p className="mt-1 text-sm font-bold text-white">{variantLabel}</p>
      </div>
    </div>
  )
}