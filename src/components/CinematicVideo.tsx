import React, { useEffect, useRef, useState } from 'react';
import { VideoAssetConfig } from '../config/assets.config';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CinematicVideoProps {
  asset: VideoAssetConfig;
  isActive: boolean;
  soundEnabled: boolean;
  className?: string;
  objectPosition?: string;
  forceMount?: boolean;
  onEnded?: () => void;
  onError?: () => void;
}

/**
 * 4K-Ready, Smooth-Transitioning Cinematic Video Layer:
 * - Defers network loading until approaching viewport (so opening film never competes for bandwidth).
 * - Pre-warms first frames (`preload="auto"`) once within buffer window so entry transitions never hitch.
 * - Immediately pauses inactive chapters so only one video decodes at a time.
 * - Crossfades volume gently via requestAnimationFrame when sound is toggled.
 */
export const CinematicVideo: React.FC<CinematicVideoProps> = ({
  asset,
  isActive,
  soundEnabled,
  className = '',
  objectPosition = '50% 50%',
  forceMount = false,
  onEnded,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(forceMount);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);
  const reducedMotion = useReducedMotion();

  // Mount & pre-warm video only when approaching viewport or active
  useEffect(() => {
    if (forceMount || isActive) {
      setShouldLoad(true);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1100px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [forceMount, isActive]);

  // Single-active playback management
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || hasError) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    if (isActive) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          video.muted = true;
          void video.play().catch(() => {});
        });
      }
    } else {
      video.pause();
    }
  }, [isActive, shouldLoad, hasError, reducedMotion]);

  // Smooth RAF audio ramp instead of abrupt unmute clicks
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;
    const targetVolume = soundEnabled && isActive ? 0.28 : 0;

    if (targetVolume > 0) {
      video.muted = false;
    }

    const stepVolume = () => {
      const diff = targetVolume - video.volume;
      if (Math.abs(diff) < 0.015) {
        video.volume = targetVolume;
        if (targetVolume === 0) video.muted = true;
        return;
      }
      video.volume = Math.min(1, Math.max(0, video.volume + diff * 0.14));
      rafId = window.requestAnimationFrame(stepVolume);
    };

    rafId = window.requestAnimationFrame(stepVolume);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [soundEnabled, isActive]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: asset.fallbackGradient }}
    >
      {shouldLoad && !hasError && (
        <video
          ref={videoRef}
          src={asset.encodedPath}
          playsInline
          muted
          loop={asset.loop}
          preload="auto"
          aria-label={asset.depiction}
          onCanPlay={() => setIsReady(true)}
          onLoadedData={() => setIsReady(true)}
          onEnded={onEnded}
          onError={() => {
            setHasError(true);
            onError?.();
          }}
          style={{ objectPosition }}
          className={`media-4k h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};
