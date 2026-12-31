import { useEffect, useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import { YOUTUBE_HANDLE, YOUTUBE_URL } from '../data/siteData';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  publishedAt: string;
  isShort: boolean;
}

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;

const FALLBACK_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'XhmGRgf2tWo',
    title: 'Your Competitors Are Getting Your Customers. What About You? | Meta Ads Decoded',
    description:
      'Why customers choose your competitors—and how strategic Meta Ads and creatives help your business get discovered and drive action.',
    url: 'https://www.youtube.com/shorts/XhmGRgf2tWo',
    thumbnailUrl: 'https://i1.ytimg.com/vi/XhmGRgf2tWo/hqdefault.jpg',
    publishedAt: '2026-12-31T11:09:49+00:00',
    isShort: true,
  },
  {
    id: '-iKJVfeXeGo',
    title: 'Running Meta Ads But Still Not Getting Results? | Meta Ads Decoded',
    description:
      'Getting leads is one thing—turning those leads into paying customers is what matters. Learn how audience clarity and creative strategy change results.',
    url: 'https://www.youtube.com/shorts/-iKJVfeXeGo',
    thumbnailUrl: 'https://i2.ytimg.com/vi/-iKJVfeXeGo/hqdefault.jpg',
    publishedAt: '2026-12-31T11:05:46+00:00',
    isShort: true,
  },
];

function formatDate(iso: string): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '';
  return new Date(ts).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function YouTubeVideosSection() {
  const [videos, setVideos] = useState<YouTubeVideoItem[]>(FALLBACK_VIDEOS);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/youtube-videos')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; videos?: YouTubeVideoItem[] } | null) => {
        if (!active || !data?.ok || !Array.isArray(data.videos)) return;
        const safe = data.videos.filter((v) => v && VIDEO_ID_RE.test(v.id));
        if (safe.length > 0) {
          setVideos(safe);
        }
      })
      .catch(() => {
        // Keep verified fallback videos silently
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="videos"
      aria-labelledby="youtube-videos-heading"
      className="scroll-mt-20 border-t border-[#E5EAF2] bg-[#F5F8FC] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DC2626] sm:text-sm">
              <Youtube className="h-4 w-4" aria-hidden="true" />
              <span>Meta Ads Decoded · YouTube</span>
            </p>
            <h2 id="youtube-videos-heading" className="type-h2 mt-2.5 text-[#202431]">
              Watch Our Latest Videos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#596579] sm:text-base">
              Short, practical breakdowns on Meta Ads, lead quality, creative strategy, and turning
              paid clicks into customers—auto-updated from our official YouTube channel.
            </p>
          </div>

          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#DC2626] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C] whitespace-nowrap"
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
            <span>Subscribe on YouTube ({YOUTUBE_HANDLE})</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.slice(0, 6).map((video) => {
            const isPlaying = activeVideoId === video.id;
            const dateLabel = formatDate(video.publishedAt);
            const embedUrl = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`;

            return (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#101D35] ${
                    video.isShort ? 'aspect-[9/12] sm:aspect-[4/5]' : 'aspect-video'
                  }`}
                >
                  {isPlaying ? (
                    <iframe
                      src={embedUrl}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(video.id)}
                      aria-label={`Play video: ${video.title}`}
                      className="group relative h-full w-full cursor-pointer text-left"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101D35]/75 via-[#101D35]/20 to-transparent" />
                      <span className="absolute top-3 left-3 rounded-full bg-[#101D35]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {video.isShort ? 'YouTube Short' : 'Video'}
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-xl transition-transform duration-200 group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {dateLabel && (
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#596579]">
                        {dateLabel}
                      </p>
                    )}
                    <h3 className="mt-1.5 line-clamp-2 font-heading text-base font-extrabold leading-snug text-[#202431]">
                      {video.title}
                    </h3>
                    {video.description && (
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#596579]">
                        {video.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E5EAF2] pt-3.5">
                    {!isPlaying ? (
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(video.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Play here</span>
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-[#DC2626]">Playing now</span>
                    )}

                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#596579] transition-colors hover:text-[#DC2626]"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
