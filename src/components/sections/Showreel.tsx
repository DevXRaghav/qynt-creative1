"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const REELS = [
  {
    id: "master",
    label: "Studio Master Reel",
    division: "QYNT Creatives · 2026",
    title: "Cross-division film, brand & digital showcase",
    src: "/Video-31462.mp4",
  },
  {
    id: "ai-films",
    label: "AI Commercials",
    division: "QYNT Films",
    title: "High-velocity AI-native ad film production",
    src: "/Generated Video August 14, 2026 - 9_56PM.mp4",
  },
  {
    id: "social-reels",
    label: "Social & Creator",
    division: "QYNT Social",
    title: "Platform-native reels engineered for organic reach",
    src: "/Video-28440.mp4",
  },
];

export function Showreel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeReel = REELS[activeIndex];

  const handleSelectReel = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="showreel"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header + Interactive Division Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Selected Showreel
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Crafted for screens that refuse to wait.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select showreel division"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#121216] border border-white/[0.08] self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {REELS.map((reel, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectReel(idx)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? "bg-white text-[#09090b]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {reel.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cinema Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] bg-[#121216]">
          <div className="relative aspect-video w-full bg-black">
            <video
              key={activeReel.src}
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src={activeReel.src} type="video/mp4" />
            </video>

            {/* Bottom Control Scrim */}
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/45 to-transparent flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-code text-zinc-300 uppercase tracking-wider">
                  {activeReel.division}
                </p>
                <p className="text-base md:text-lg font-semibold text-white mt-0.5">
                  {activeReel.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isMuted ? "Unmute" : "Mute"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
