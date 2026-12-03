import { useEffect, useCallback } from 'react';
import { X, Clock } from 'lucide-react';

export default function VideoModal({ isOpen, onClose, video }) {
  const handleEscape = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  // sportId + videoFile are set once a real video has been added under
  // public/videos/<sportId>/<videoFile>; until then we show a clear
  // "coming soon" placeholder instead of a video that doesn't match the sport.
  const hasVideo = Boolean(video?.sportId && video?.videoFile);
  const videoSrc = hasVideo ? `/videos/${video.sportId}/${video.videoFile}` : null;
  const PlaceholderIcon = video?.icon || Clock;

  return (
    <div
      data-testid="video-modal"
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal content */}
      <div
        className="relative z-10 w-[90%] max-w-4xl mx-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          data-testid="video-modal-close"
          onClick={onClose}
          className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video container */}
        <div className="rounded-2xl overflow-hidden bg-black shadow-2xl">
          <div className="aspect-video relative">
            {hasVideo ? (
              <video
                src={videoSrc}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3" style={{ background: `radial-gradient(circle at 50% 40%, ${video?.color || '#FF4F7B'}25 0%, #0A0A0A 70%)` }}>
                <PlaceholderIcon className="w-12 h-12" style={{ color: video?.color || '#FF4F7B' }} />
                <p className="text-white/70 font-body text-sm">Demo video coming soon</p>
              </div>
            )}
          </div>
        </div>

        {/* Video info */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <h3 className="text-white font-heading font-bold text-lg">
              {video?.title || 'GameLens Match Analysis'}
            </h3>
            <p className="text-white/60 text-sm font-body mt-0.5">
              {video?.subtitle || 'Full demonstration of real-time AI sports intelligence'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
