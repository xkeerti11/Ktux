import { useState, useEffect } from 'react';
import { ExternalLink, Globe, Play, Video, RotateCcw } from 'lucide-react';

interface ProjectLivePreviewProps {
  liveUrl?: string;
  title: string;
  industryTag?: string;
  height?: number | string;
  interactive?: boolean;
  previewImage?: string;
  isActiveCard?: boolean;
}

// Extracts YouTube video ID from standard watch, share, or shorts URLs
function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return shortsMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return watchMatch[1];
  const beMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (beMatch) return beMatch[1];
  return null;
}

export function ProjectLivePreview({
  liveUrl,
  title,
  industryTag = 'WEB',
  height = 280,
  interactive = false,
  previewImage,
  isActiveCard = true,
}: ProjectLivePreviewProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  // Automatically STOP video playback when user switches to another card
  useEffect(() => {
    if (!isActiveCard) {
      setIsPlayingVideo(false);
    }
  }, [isActiveCard]);

  // Reset playback if liveUrl changes
  useEffect(() => {
    setIsPlayingVideo(false);
  }, [liveUrl]);

  // Extract clean domain or video path for display
  const youtubeId = extractYouTubeId(liveUrl);
  const isYouTube = Boolean(youtubeId);

  const domain = liveUrl
    ? isYouTube
      ? (liveUrl.includes('/shorts/') ? `youtube.com/shorts/${youtubeId}` : `youtu.be/${youtubeId}`)
      : liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : '';

  // YouTube thumbnail fallback
  const resolvedPoster = previewImage || (youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : '');

  // ChatSphere or known X-Frame restricted domains use high-res UI preview
  const isXFrameRestricted = domain.includes('chatsphere');
  const showFallbackImage = !isYouTube && (isXFrameRestricted || iframeError);

  return (
    <div
      className={`project-live-preview-container plp-wrap${interactive ? ' plp-wrap--interactive' : ''}`}
      style={{ height: typeof height === 'number' ? `${height}px` : height }}
    >
      {/* Mini Browser Toolbar */}
      <div className="plp-bar">
        <div className="plp-dots" aria-hidden="true">
          <span className="plp-dot plp-dot--r" />
          <span className="plp-dot plp-dot--y" />
          <span className="plp-dot plp-dot--g" />
        </div>

        {domain && (
          <div className="plp-url">
            {isYouTube ? (
              <Video size={13} color="#EF4444" aria-hidden="true" />
            ) : (
              <Globe size={13} color="#10B981" aria-hidden="true" />
            )}
            <span>{domain}</span>
          </div>
        )}

        <div className="plp-meta">
          <div className="plp-status-wrap">
            <span className={`plp-status-dot ${isYouTube ? 'plp-status-dot--yt' : 'plp-status-dot--live'}`} />
            <span className={`plp-status-txt ${isYouTube ? 'plp-status-txt--yt' : 'plp-status-txt--live'}`}>
              {isYouTube ? 'AI UGC DEMO' : 'LIVE'}
            </span>
          </div>
          {liveUrl && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(liveUrl, '_blank', 'noreferrer,noopener');
              }}
              title={isYouTube ? 'Watch on YouTube' : 'Open full site in new tab'}
              aria-label={isYouTube ? 'Watch video on YouTube' : 'Open live site in new tab'}
              className="plp-ext-btn"
            >
              <ExternalLink size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Live Viewport Area */}
      <div className="plp-stage">
        {/* CASE A: YouTube Video / Shorts Embed */}
        {isYouTube ? (
          interactive || isPlayingVideo ? (
            <div className="plp-media-box">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={`${title} AI UGC Video Demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="plp-iframe"
              />
              {!interactive && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlayingVideo(false);
                  }}
                  title="Close video preview"
                  className="plp-close-btn"
                >
                  <RotateCcw size={12} /> Close
                </button>
              )}
            </div>
          ) : (
            <div className="plp-media-box">
              {resolvedPoster && (
                <img
                  src={resolvedPoster}
                  alt={`${title} Video Thumbnail`}
                  className="plp-poster"
                />
              )}

              <div className="plp-scrim">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlayingVideo(true);
                  }}
                  className="plp-play-btn"
                  aria-label="Play AI UGC Video Demo"
                >
                  <Play size={26} fill="#09090B" style={{ marginLeft: 3 }} />
                </button>

                <div>
                  <span className="plp-watch-pill">
                    Watch AI UGC Video Demo
                  </span>
                </div>
              </div>
            </div>
          )
        ) : interactive ? (
          /* CASE B: Full Interactive Case Study Detail View (Websites) */
          !showFallbackImage ? (
            <iframe
              src={liveUrl}
              title={`${title} Live Platform View`}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setIframeLoaded(true)}
              onError={() => setIframeError(true)}
              className="plp-iframe plp-iframe--site"
            />
          ) : (
            <div className="plp-fallback">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt={`${title} Preview`}
                  className="plp-cover"
                />
              ) : null}
              <div className="plp-fallback-overlay">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="button button-primary plp-fallback-cta"
                  >
                    Open Live Application <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          )
        ) : (
          /* CASE C: Card View for Standard Websites (Portfolio / Homepage) */
          !showFallbackImage ? (
            <div className="plp-media-box">
              <iframe
                src={liveUrl}
                title={`${title} Preview`}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                onLoad={() => setIframeLoaded(true)}
                onError={() => setIframeError(true)}
                className="plp-iframe plp-iframe--site plp-iframe--passive"
              />
            </div>
          ) : (
            <div className="plp-media-box">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt={`${title} Preview`}
                  className="plp-cover"
                />
              ) : (
                <div className="plp-placeholder">
                  <Globe size={24} color="#C9A227" />
                  <span>{title}</span>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}
