"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Film,
  BookOpen,
  LayoutGrid,
  Play,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  FileText,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/Reveal";
import {
  portfolioData,
  type CreativeMediaItem,
  type MediaGalleryItem,
} from "@/data/portfolio";

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function getInstagramEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("instagram.com")) return null;
    const match = parsed.pathname.match(/\/(reel|reels|p)\/([^/?#]+)/i);
    if (!match) return null;
    const kind = match[1].toLowerCase() === "p" ? "p" : "reel";
    return `https://www.instagram.com/${kind}/${match[2]}/embed/`;
  } catch {
    return null;
  }
}

function getCardCoverImage(item: CreativeMediaItem): string | null {
  if (item.thumbnailUrl) return item.thumbnailUrl;
  for (const media of item.gallery) {
    if (media.type === "image") return media.src;
    if (media.poster) return media.poster;
  }
  return null;
}

function MediaVisualStage({ item }: { item: CreativeMediaItem }) {
  const coverImage = getCardCoverImage(item);
  const firstVideo = !coverImage
    ? item.gallery.find((g) => g.type === "video")
    : undefined;

  if (coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0A0A0A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#0A0A0A]/85 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F5] backdrop-blur-sm">
          <Images className="h-3 w-3 text-[#E11D48]" />
          <span>
            {item.gallery.length}{" "}
            {item.gallery.length === 1 ? "ITEM" : "ITEMS"}
          </span>
        </div>
      </div>
    );
  }

  if (firstVideo) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0A0A0A]">
        <video
          src={firstVideo.src}
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E11D48]/60 bg-[#0A0A0A]/85 shadow-[0_0_24px_rgba(225,29,72,0.35)] transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-[#E11D48] text-[#E11D48]" />
          </div>
        </div>
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#0A0A0A]/85 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F5] backdrop-blur-sm">
          <Film className="h-3 w-3 text-[#E11D48]" />
          <span>
            {item.gallery.length}{" "}
            {item.gallery.length === 1 ? "REEL" : "REELS"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0D0D0D]">
      <div
        className="absolute inset-0 bg-architectural-grid opacity-80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#E11D48]/14 via-transparent to-[#0A0A0A]/90 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      {item.kind === "posters" && (
        <div className="relative flex h-full items-center justify-center gap-3 p-5">
          <div className="flex h-32 w-24 -rotate-6 flex-col justify-between rounded-md border border-[#262626] bg-[#141414] p-2.5 transition-transform duration-300 group-hover:-rotate-8">
            <span className="font-mono text-[7px] text-[#E11D48]">POSTER 01</span>
            <div className="space-y-1.5">
              <div className="h-2 w-14 rounded bg-[#F5F5F5]/85" />
              <div className="h-1.5 w-10 rounded bg-[#525252]" />
            </div>
            <span className="font-mono text-[7px] text-[#737373]">CODE&#123;Y&#125;GEN</span>
          </div>

          <div className="z-10 flex h-36 w-28 flex-col justify-between rounded-md border border-[#E11D48]/50 bg-[#181014] p-3 shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
            <span className="font-mono text-[8px] text-[#F43F5E]">POSTER 02</span>
            <div className="space-y-1.5">
              <div className="h-2.5 w-16 rounded bg-[#F5F5F5]" />
              <div className="h-1.5 w-12 rounded bg-[#E11D48]/75" />
              <div className="mt-2 h-8 rounded border border-[#262626] bg-[#0A0A0A]/80" />
            </div>
            <span className="font-mono text-[7px] text-[#A3A3A3]">GALLERY</span>
          </div>

          <div className="flex h-32 w-24 rotate-6 flex-col justify-between rounded-md border border-[#262626] bg-[#121212] p-2.5 transition-transform duration-300 group-hover:rotate-8">
            <span className="font-mono text-[7px] text-[#E11D48]">POSTER 03</span>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-7 rounded bg-[#262626]" />
              <div className="h-7 rounded bg-[#E11D48]/25" />
            </div>
            <span className="font-mono text-[7px] text-[#737373]">CAMPAIGN</span>
          </div>
        </div>
      )}

      {item.kind === "book-cover" && (
        <div className="relative flex h-full items-center justify-center gap-5 p-6">
          <div className="flex h-32 w-22 -rotate-3 flex-col justify-between rounded-r-md border border-[#262626] border-l-4 border-l-[#E11D48] bg-[#141414] p-3 shadow-xl transition-transform duration-300 group-hover:-rotate-6">
            <span className="font-mono text-[7px] tracking-widest text-[#E11D48]">
              EDITION 01
            </span>
            <div className="space-y-1">
              <div className="h-1.5 w-11 rounded-full bg-[#F5F5F5]/80" />
              <div className="h-1.5 w-7 rounded-full bg-[#737373]" />
            </div>
          </div>
          <div className="flex h-36 w-26 rotate-2 flex-col justify-between rounded-r-md border border-[#E11D48]/45 border-l-4 border-l-[#E11D48] bg-[#171114] p-3.5 shadow-2xl transition-transform duration-300 group-hover:rotate-4">
            <span className="font-mono text-[8px] tracking-widest text-[#F43F5E]">
              AMAZON KDP
            </span>
            <div className="space-y-1.5">
              <div className="h-2 w-14 rounded-full bg-[#F5F5F5]" />
              <div className="h-1.5 w-10 rounded-full bg-[#E11D48]/80" />
            </div>
            <div className="flex items-center justify-between border-t border-[#262626] pt-2 font-mono text-[7px] text-[#A3A3A3]">
              <BookOpen className="h-3 w-3 text-[#E11D48]" />
              <span>GALLERY</span>
            </div>
          </div>
        </div>
      )}

      {item.kind === "reels" && (
        <div className="relative flex h-full items-center justify-center gap-3 p-5">
          <div className="flex h-32 w-18 -rotate-3 flex-col justify-between rounded-lg border border-[#262626] bg-[#111111] p-2 transition-transform duration-300 group-hover:-rotate-6">
            <span className="font-mono text-[7px] text-[#737373]">REEL 01</span>
            <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full border border-[#262626] bg-[#1A1A1A]">
              <Play className="ml-0.5 h-2.5 w-2.5 text-[#A3A3A3]" />
            </div>
            <span className="font-mono text-[7px] text-[#525252]">9:16</span>
          </div>

          <div className="z-10 flex h-36 w-22 flex-col justify-between rounded-xl border border-[#E11D48]/55 bg-[#171014] p-2.5 shadow-[0_0_28px_rgba(225,29,72,0.22)] transition-transform duration-300 group-hover:scale-105">
            <div className="flex items-center justify-between font-mono text-[7px] text-[#F43F5E]">
              <span>REELS</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
            </div>
            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#E11D48]/70 bg-[#0A0A0A]/90">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-[#E11D48] text-[#E11D48]" />
            </div>
            <div className="space-y-1">
              <div className="h-1 w-12 rounded-full bg-[#F5F5F5]/75" />
              <div className="h-1 w-8 rounded-full bg-[#E11D48]/60" />
            </div>
          </div>

          <div className="flex h-32 w-18 rotate-3 flex-col justify-between rounded-lg border border-[#262626] bg-[#111111] p-2 transition-transform duration-300 group-hover:rotate-6">
            <span className="font-mono text-[7px] text-[#737373]">REEL 03</span>
            <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full border border-[#262626] bg-[#1A1A1A]">
              <Play className="ml-0.5 h-2.5 w-2.5 text-[#A3A3A3]" />
            </div>
            <span className="font-mono text-[7px] text-[#525252]">9:16</span>
          </div>
        </div>
      )}
    </div>
  );
}

function LightboxMediaViewer({ asset }: { asset: MediaGalleryItem }) {
  if (asset.type === "image") {
    return (
      <div className="flex max-h-[65vh] w-full items-center justify-center overflow-hidden rounded-lg border border-[#262626] bg-[#0A0A0A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset.src}
          alt={asset.title}
          className="max-h-[65vh] w-auto max-w-full object-contain"
        />
      </div>
    );
  }

  if (asset.type === "video") {
    return (
      <div className="flex max-h-[65vh] w-full items-center justify-center overflow-hidden rounded-lg border border-[#262626] bg-black">
        <video
          key={asset.src}
          src={asset.src}
          poster={asset.poster}
          controls
          playsInline
          className="max-h-[65vh] w-auto max-w-full rounded-lg"
        />
      </div>
    );
  }

  if (asset.type === "instagram") {
    const embedUrl = getInstagramEmbedUrl(asset.src);
    return (
      <div className="flex flex-col items-center gap-3">
        {embedUrl ? (
          <div className="h-[520px] w-full max-w-[340px] overflow-hidden rounded-lg border border-[#262626] bg-black">
            <iframe
              key={embedUrl}
              src={embedUrl}
              title={asset.title}
              className="h-full w-full"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="w-full rounded-lg border border-[#262626] bg-[#0A0A0A] p-8 text-center text-sm text-[#A3A3A3]">
            Open this Instagram Reel directly using the link below.
          </div>
        )}
        <a
          href={asset.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#E11D48] px-4 py-2 text-xs font-medium text-[#F5F5F5] hover:bg-[#DC2626]"
        >
          <span>Open on Instagram</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  if (asset.type === "youtube") {
    const embedUrl = getYouTubeEmbedUrl(asset.src);
    return embedUrl ? (
      <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#262626] bg-black">
        <iframe
          key={embedUrl}
          src={embedUrl}
          title={asset.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    ) : (
      <div className="rounded-lg border border-[#262626] bg-[#0A0A0A] p-8 text-center">
        <a
          href={asset.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#E11D48] px-4 py-2 text-xs font-medium text-[#F5F5F5]"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="h-[60vh] w-full overflow-hidden rounded-lg border border-[#262626] bg-[#0A0A0A]">
        <iframe
          key={asset.src}
          src={asset.src}
          title={asset.title}
          className="h-full w-full"
        />
      </div>
      <div className="flex justify-end">
        <a
          href={asset.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 font-mono text-xs text-[#F5F5F5] hover:border-[#E11D48]/60"
        >
          <FileText className="h-3.5 w-3.5 text-[#E11D48]" />
          <span>Open PDF</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

const TOOL_ICON = {
  posters: LayoutGrid,
  "book-cover": BookOpen,
  reels: Film,
} as const;

export function CreativeMediaSection() {
  const { creativeMedia } = portfolioData;
  const [selectedCard, setSelectedCard] = useState<CreativeMediaItem | null>(
    null
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const openGallery = (card: CreativeMediaItem) => {
    setSelectedCard(card);
    setActiveIndex(0);
  };

  const closeGallery = useCallback(() => {
    setSelectedCard(null);
    setActiveIndex(0);
  }, []);

  const stepGallery = useCallback(
    (delta: number) => {
      if (!selectedCard || selectedCard.gallery.length < 2) return;
      setActiveIndex(
        (prev) =>
          (prev + delta + selectedCard.gallery.length) %
          selectedCard.gallery.length
      );
    },
    [selectedCard]
  );

  useEffect(() => {
    if (!selectedCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowRight") stepGallery(1);
      if (e.key === "ArrowLeft") stepGallery(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCard, closeGallery, stepGallery]);

  const activeAsset =
    selectedCard && selectedCard.gallery.length > 0
      ? selectedCard.gallery[activeIndex] ?? selectedCard.gallery[0]
      : null;

  return (
    <section
      id="creative-media"
      className="relative border-b border-[#262626]/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index={creativeMedia.index}
          eyebrow={creativeMedia.eyebrow}
          headline={creativeMedia.headline}
          subtitle={creativeMedia.subtitle}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {creativeMedia.items.map((item) => {
            const Icon = TOOL_ICON[item.kind];
            const count = item.gallery.length;
            return (
              <StaggerItem key={item.id}>
                <article
                  onClick={() => openGallery(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openGallery(item);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${item.title} gallery`}
                  className="card-surface group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl outline-none focus-visible:border-[#E11D48]"
                >
                  <MediaVisualStage item={item} />

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] text-[#E5E5E5]">
                          <Icon className="h-3.5 w-3.5 text-[#E11D48]" />
                          {item.tool}
                        </span>
                        <span className="font-mono text-[11px] text-[#737373]">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] transition-colors group-hover:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#262626] pt-4 font-mono text-xs">
                      <span className="text-[#737373]">{item.format}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#F43F5E] transition-transform duration-200 group-hover:translate-x-0.5">
                        <span>
                          {count > 0
                            ? `Open Gallery (${count})`
                            : "Open Gallery"}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.title} gallery`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#141414] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#262626] px-6 py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#E11D48]">
                    {selectedCard.tool} · {selectedCard.format}
                    {selectedCard.gallery.length > 0 && (
                      <span className="ml-2 text-[#A3A3A3]">
                        ({String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(selectedCard.gallery.length).padStart(2, "0")})
                      </span>
                    )}
                  </p>
                  <h3 className="mt-0.5 truncate text-base font-semibold text-[#F5F5F5]">
                    {activeAsset ? activeAsset.title : selectedCard.title}
                  </h3>
                  {activeAsset?.caption && (
                    <p className="font-mono text-[11px] text-[#A3A3A3]">
                      {activeAsset.caption}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {selectedCard.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepGallery(-1)}
                        aria-label="Previous gallery item"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] transition-colors hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepGallery(1)}
                        aria-label="Next gallery item"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] transition-colors hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={closeGallery}
                    aria-label="Close gallery"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] transition-colors hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto p-6">
                {activeAsset ? (
                  <>
                    <LightboxMediaViewer asset={activeAsset} />

                    {selectedCard.gallery.length > 1 && (
                      <div className="mt-5 flex items-center gap-2.5 overflow-x-auto border-t border-[#262626] pb-1 pt-4">
                        {selectedCard.gallery.map((gItem, idx) => {
                          const isCurrent = idx === activeIndex;
                          const thumbSrc =
                            gItem.type === "image" ? gItem.src : gItem.poster;

                          if (thumbSrc) {
                            return (
                              <button
                                key={`${gItem.title}-${idx}`}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-label={`View ${gItem.title}`}
                                className={`group relative h-16 w-14 shrink-0 overflow-hidden rounded-md border transition-all ${
                                  isCurrent
                                    ? "border-[#E11D48] ring-2 ring-[#E11D48]/40"
                                    : "border-[#262626] opacity-65 hover:border-[#E11D48]/60 hover:opacity-100"
                                }`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={thumbSrc}
                                  alt={gItem.title}
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute bottom-0.5 right-0.5 rounded bg-black/75 px-1 font-mono text-[9px] text-[#F5F5F5]">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                              </button>
                            );
                          }

                          return (
                            <button
                              key={`${gItem.title}-${idx}`}
                              type="button"
                              onClick={() => setActiveIndex(idx)}
                              className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                                isCurrent
                                  ? "border-[#E11D48] bg-[#E11D48]/15 text-[#F5F5F5]"
                                  : "border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] hover:border-[#E11D48]/50 hover:text-[#F5F5F5]"
                              }`}
                            >
                              <span className="text-[#E11D48]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="max-w-[160px] truncate">
                                {gItem.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#262626] bg-[#0A0A0A] p-7 text-center text-sm text-[#A3A3A3]">
                    No items in this gallery yet.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
