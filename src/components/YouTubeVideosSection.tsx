import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import { YOUTUBE_HANDLE, YOUTUBE_URL } from '../data/siteData';
import {
  FALLBACK_YOUTUBE_VIDEOS,
  fetchLatestYouTubeVideos,
  rankVideosByTopic,
  type YouTubeVideoItem,
} from '../utils/youtubeTopicMatch';

export type { YouTubeVideoItem };

export interface YouTubeVideosSectionProps {
  topic?: string;
  keywords?: string[];
  limit?: number;
  compact?: boolean;
  surface?: 'white' | 'tint';
  headingOverride?: string;
  descriptionOverride?: string;
}

const CLIENT_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

function formatDate(iso: string): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '';
  return new Date(ts).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function YouTubeVideosSection({
  topic,
  keywords,
  limit,
  compact = false,
  surface = 'tint',
  headingOverride,
  descriptionOverride,
}: YouTubeVideosSectionProps = {}) {
  const [videos, setVideos] = useState<YouTubeVideoItem[]>(FALLBACK_YOUTUBE_VIDEOS);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadVideos = (force = false) => {
      void fetchLatestYouTubeVideos(force).then((items) => {
        if (active && items.length > 0) {
          setVideos(items);
        }
      });
    };

    loadVideos(false);

    const intervalId = window.setInterval(() => loadVideos(true), CLIENT_REFRESH_INTERVAL_MS);
    const onFocus = () => {
      loadVideos(true);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        loadVideos(true);
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const maxCards = limit ?? (compact ? 3 : 6);
  const { videos: displayVideos, hasTopicMatch } = useMemo(() => {
    if (!topic && (!keywords || keywords.length === 0)) {
      return { videos: videos.slice(0, maxCards), hasTopicMatch: false };
    }
    return rankVideosByTopic(videos, { topic, keywords, limit: maxCards });
  }, [videos, topic, keywords, maxCards]);

  const headingText =
    headingOverride ||
    (compact
      ? hasTopicMatch
        ? 'Watch & Understand This Topic'
        : 'Watch Our Latest Breakdowns'
      : 'Watch Our Latest Videos');

  const descriptionText =
    descriptionOverride ||
    (compact
      ? hasTopicMatch
        ? 'Short videos from our YouTube channel matched to this page—automatically updated whenever we publish new breakdowns.'
        : 'Quick, practical breakdowns from our YouTube channel on Meta Ads, lead quality, and turning clicks into customers.'
      : 'Short, practical breakdowns on Meta Ads, lead quality, creative strategy, and turning paid clicks into customers—auto-updated from our official YouTube channel.');

  const gridCols =
    displayVideos.length === 1
      ? 'grid-cols-1 max-w-md'
      : displayVideos.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id={compact ? undefined : 'videos'}
      aria-labelledby={compact ? undefined : 'youtube-videos-heading'}
      className={`${compact ? 'py-12 sm:py-16' : 'scroll-mt-20 py-14 sm:py-20'} border-t border-[#E5EAF2] ${
        surface === 'white' ? 'bg-white' : 'bg-[#F5F8FC]'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DC2626] sm:text-sm">
              <Youtube className="h-4 w-4" aria-hidden="true" />
              <span>
                {compact && hasTopicMatch
                  ? 'Related Video · Meta Ads Decoded'
                  : 'Meta Ads Decoded · YouTube'}
              </span>
            </p>
            <h2
              id={compact ? undefined : 'youtube-videos-heading'}
              className="type-h2 mt-2.5 text-[#202431]"
            >
              {headingText}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#596579] sm:text-base">
              {descriptionText}
            </p>
          </div>

          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#DC2626] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C] whitespace-nowrap"
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
            <span>{compact ? `Watch on YouTube` : `Subscribe on YouTube (${YOUTUBE_HANDLE})`}</span>
          </a>
        </div>

        <div className={`mt-8 grid gap-6 ${gridCols}`}>
          {displayVideos.map((video) => {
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
