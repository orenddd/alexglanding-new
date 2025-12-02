import React, { useState, useEffect, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface LazyBunnyVideoProps {
  /**
   * Full Bunny.net embed URL (e.g., https://iframe.mediadelivery.net/embed/553656/video-id)
   */
  videoUrl: string;
  
  /**
   * Optional thumbnail URL. If not provided, will be generated from video URL
   */
  thumbnailUrl?: string;
  
  /**
   * Alt text for the thumbnail image
   */
  alt?: string;
  
  /**
   * Aspect ratio padding (e.g., "56.25%" for 16:9, "133.33%" for 3:4 portrait)
   */
  aspectRatio?: string;
  
  /**
   * Whether to autoplay when video becomes visible in viewport
   * @default false
   */
  autoplayOnVisible?: boolean;
  
  /**
   * Whether to load on click only (ignores viewport visibility)
   * @default false
   */
  loadOnClickOnly?: boolean;
  
  /**
   * Additional CSS classes for the container
   */
  className?: string;
  
  /**
   * Additional iframe parameters (will be merged with defaults)
   */
  iframeParams?: Record<string, string>;
}

/**
 * Extracts video ID and library ID from Bunny.net embed URL
 */
const parseBunnyUrl = (url: string): { libraryId: string; videoId: string } | null => {
  try {
    // Match pattern: https://iframe.mediadelivery.net/embed/{libraryId}/{videoId}
    const match = url.match(/mediadelivery\.net\/embed\/([^\/]+)\/([^\/\?]+)/);
    if (match) {
      return {
        libraryId: match[1],
        videoId: match[2]
      };
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Generates thumbnail URL from Bunny.net video URL
 * Tries multiple formats and API endpoints
 */
const getThumbnailUrl = (videoUrl: string, libraryId?: string, videoId?: string): string => {
  if (libraryId && videoId) {
    // Try multiple Bunny.net thumbnail formats
    // Format 1: vz-{libraryId}.b-cdn.net/{videoId}/thumbnail.jpg
    // Format 2: iframe.mediadelivery.net/embed/{libraryId}/{videoId}/thumbnail.jpg
    // Format 3: vz-{libraryId}.b-cdn.net/{videoId}/preview.jpg
    return `https://vz-${libraryId}.b-cdn.net/${videoId}/thumbnail.jpg`;
  }
  
  const parsed = parseBunnyUrl(videoUrl);
  if (parsed) {
    // Try the standard format first
    return `https://vz-${parsed.libraryId}.b-cdn.net/${parsed.videoId}/thumbnail.jpg`;
  }
  
  // Fallback to a gradient placeholder
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"%3E%3Cdefs%3E%3ClinearGradient id="grad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23333;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23000;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23grad)" width="16" height="9"/%3E%3C/svg%3E';
};

/**
 * Builds the full iframe src URL with parameters
 */
const buildIframeSrc = (videoUrl: string, params?: Record<string, string>): string => {
  const defaultParams = {
    autoplay: 'true',
    loop: 'true',
    muted: 'true',
    controls: 'false',
    responsive: 'true'
  };
  
  const mergedParams = { ...defaultParams, ...params };
  const queryString = new URLSearchParams(mergedParams).toString();
  
  // Ensure videoUrl doesn't already have query params
  const baseUrl = videoUrl.split('?')[0];
  return `${baseUrl}?${queryString}`;
};

/**
 * LazyBunnyVideo Component
 * 
 * Implements lazy loading for Bunny.net videos with:
 * - Thumbnail preview with play button
 * - IntersectionObserver for viewport-based loading
 * - Click-to-load functionality
 * - Configurable autoplay behavior
 * 
 * Performance benefits:
 * - No iframe/scripts loaded until interaction or visibility
 * - Reduces initial page load time and network requests
 * - Improves Core Web Vitals (LCP, FCP)
 */
const LazyBunnyVideo: React.FC<LazyBunnyVideoProps> = ({
  videoUrl,
  thumbnailUrl,
  alt = 'Video thumbnail',
  aspectRatio = '56.25%', // Default 16:9
  autoplayOnVisible = false,
  loadOnClickOnly = false,
  className = '',
  iframeParams
}) => {
  const isMobile = useIsMobile();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const parsed = parseBunnyUrl(videoUrl);
  const finalThumbnailUrl = thumbnailUrl || (parsed ? getThumbnailUrl(videoUrl, parsed.libraryId, parsed.videoId) : getThumbnailUrl(videoUrl));

  /**
   * Sets up IntersectionObserver to detect when video enters viewport
   * Automatically loads video when it becomes visible (unless loadOnClickOnly is true)
   */
  useEffect(() => {
    // Skip observer if loading only on click
    if (loadOnClickOnly || !containerRef.current) {
      return;
    }

    // Check if IntersectionObserver is supported
    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: load immediately for older browsers
      setIsVisible(true);
      setIsLoaded(true);
      return;
    }

    // Create observer to load video when it enters viewport
    // Use larger rootMargin on mobile for better performance (load earlier)
    const rootMargin = isMobile ? '200px' : '100px';
    
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Auto-load video when visible (unless explicitly click-only)
            // Use requestIdleCallback for better performance on mobile
            if (!loadOnClickOnly) {
              if (typeof requestIdleCallback !== 'undefined') {
                requestIdleCallback(() => {
                  setIsLoaded(true);
                }, { timeout: 2000 });
              } else {
                // Fallback for browsers without requestIdleCallback
                setTimeout(() => setIsLoaded(true), 100);
              }
            }
            
            // Disconnect observer once visible
            if (observerRef.current) {
              observerRef.current.disconnect();
            }
          }
        });
      },
      {
        rootMargin: rootMargin,
        threshold: 0.01 // Trigger as soon as any part is visible
      }
    );

    observerRef.current.observe(containerRef.current);

    // Cleanup
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [loadOnClickOnly]);

  /**
   * Handles click on thumbnail to load video
   */
  const handleThumbnailClick = () => {
    setHasClicked(true);
    setIsLoaded(true);
  };

  /**
   * Determines if video should be loaded
   * Loads if:
   * - User clicked the thumbnail, OR
   * - Video is visible and autoplayOnVisible is true, OR
   * - Video is visible and not loadOnClickOnly
   */
  const shouldLoadVideo = isLoaded || (isVisible && (autoplayOnVisible || !loadOnClickOnly));

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ padding: `${aspectRatio} 0 0 0`, position: 'relative' }}
    >
      {shouldLoadVideo ? (
        // Render actual video player
        <iframe
          src={buildIframeSrc(videoUrl, iframeParams)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 0
          }}
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="relative z-0"
          title={alt}
        />
      ) : (
        // Render beautiful placeholder with play button (no thumbnail needed)
        <div
          className="relative w-full h-full cursor-pointer group"
          onClick={handleThumbnailClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleThumbnailClick();
            }
          }}
          aria-label={`Play video: ${alt}`}
        >
          {/* Beautiful gradient background */}
          <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-900 to-black overflow-hidden">
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-blue-900/20 animate-pulse"></div>
            
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 animate-shimmer"></div>
          </div>
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors duration-200">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600/90 group-hover:bg-red-600 flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-200 border-4 border-white/20">
              <svg
                className="w-6 h-6 md:w-8 md:h-8 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          
          {/* Loading indicator */}
          {!isLoaded && (
            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
              לחץ לצפייה
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LazyBunnyVideo;

