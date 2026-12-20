import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ImageLinkOverlays from './ImageLinkOverlays';

const navButtonStyle = {
  position: 'fixed',
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 1002,
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  border: '1px solid rgba(255, 255, 255, 0.25)',
  backgroundColor: 'rgba(17, 24, 39, 0.65)',
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  backdropFilter: 'blur(6px)',
  transition: 'background-color 0.2s, transform 0.2s',
};

const ImageModal = ({
  src,
  links,
  images,
  initialIndex = 0,
  imageLinksMap,
  originalSize = false,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isTallImage, setIsTallImage] = useState(false);
  const [scrollInfo, setScrollInfo] = useState({
    scrollable: false,
    topPercent: 0,
    heightPercent: 20,
  });
  const scrollWrapperRef = useRef(null);
  const trackRef = useRef(null);

  const hasImageList = Array.isArray(images) && images.length > 0;

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setIsTallImage(false);
    setScrollInfo({ scrollable: false, topPercent: 0, heightPercent: 20 });
  }, [initialIndex, images, src]);

  const activeSrc = hasImageList ? images[currentIndex] : src;

  useEffect(() => {
    setIsTallImage(false);
    setScrollInfo({ scrollable: false, topPercent: 0, heightPercent: 20 });
  }, [activeSrc]);

  const updateScrollInfo = useCallback(() => {
    const el = scrollWrapperRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    if (maxScroll <= 2) {
      setScrollInfo({ scrollable: false, topPercent: 0, heightPercent: 100 });
      return;
    }
    const heightPercent = Math.max(10, (clientHeight / scrollHeight) * 100);
    const topPercent = (scrollTop / maxScroll) * (100 - heightPercent);
    setScrollInfo({ scrollable: true, topPercent, heightPercent });
  }, []);

  useEffect(() => {
    if (!isTallImage) return;
    const timer = requestAnimationFrame(updateScrollInfo);
    window.addEventListener('resize', updateScrollInfo);
    const handleTrackClick = (e) => {
    e.stopPropagation();
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track || e.target !== track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (e.clientY - rect.top) / rect.height;
    el.scrollTo({
      top: ratio * (el.scrollHeight - el.clientHeight),
      behavior: 'smooth',
    });
  };

  const handleThumbMouseDown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const startY = e.clientY;
    const startScrollTop = el.scrollTop;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const trackHeight = track.getBoundingClientRect().height;
    const thumbHeight = (scrollInfo.heightPercent / 100) * trackHeight;
    const usableTrack = Math.max(1, trackHeight - thumbHeight);

    const onMouseMove = (moveEvent) => {
      const deltaY = moveEvent.clientY - startY;
      el.scrollTop = startScrollTop + (deltaY / usableTrack) * maxScroll;
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener('resize', updateScrollInfo);
    };
  }, [isTallImage, updateScrollInfo]);
  const activeLinks = hasImageList
    ? (imageLinksMap?.[activeSrc] || links)
    : links;

  const hasMultiple = hasImageList && images.length > 1;
  const canGoPrev = hasMultiple && currentIndex > 0;
  const canGoNext = hasMultiple && currentIndex < images.length - 1;

  useEffect(() => {
    if (activeSrc) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e) => {
      if (!activeSrc) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && canGoPrev) {
        e.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight' && canGoNext) {
        e.preventDefault();
        setCurrentIndex((prev) => Math.min(images.length - 1, prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    const handleTrackClick = (e) => {
    e.stopPropagation();
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track || e.target !== track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (e.clientY - rect.top) / rect.height;
    el.scrollTo({
      top: ratio * (el.scrollHeight - el.clientHeight),
      behavior: 'smooth',
    });
  };

  const handleThumbMouseDown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const startY = e.clientY;
    const startScrollTop = el.scrollTop;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const trackHeight = track.getBoundingClientRect().height;
    const thumbHeight = (scrollInfo.heightPercent / 100) * trackHeight;
    const usableTrack = Math.max(1, trackHeight - thumbHeight);

    const onMouseMove = (moveEvent) => {
      const deltaY = moveEvent.clientY - startY;
      el.scrollTop = startScrollTop + (deltaY / usableTrack) * maxScroll;
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeSrc, canGoPrev, canGoNext, images, onClose]);

  if (!activeSrc) return null;

  const handlePrev = (e) => {
    e.stopPropagation();
    if (canGoPrev) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (canGoNext) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleTrackClick = (e) => {
    e.stopPropagation();
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track || e.target !== track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (e.clientY - rect.top) / rect.height;
    el.scrollTo({
      top: ratio * (el.scrollHeight - el.clientHeight),
      behavior: 'smooth',
    });
  };

  const handleThumbMouseDown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const startY = e.clientY;
    const startScrollTop = el.scrollTop;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const trackHeight = track.getBoundingClientRect().height;
    const thumbHeight = (scrollInfo.heightPercent / 100) * trackHeight;
    const usableTrack = Math.max(1, trackHeight - thumbHeight);

    const onMouseMove = (moveEvent) => {
      const deltaY = moveEvent.clientY - startY;
      el.scrollTop = startScrollTop + (deltaY / usableTrack) * maxScroll;
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  return (
    <div
      className="modal"
      style={{ display: 'flex', overscrollBehavior: 'contain' }}
      onClick={onClose}
    >
      {canGoPrev && (
        <button
          type="button"
          aria-label="이전 이미지"
          onClick={handlePrev}
          style={{ ...navButtonStyle, left: '16px' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.9)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.65)';
          }}
        >
          <ChevronLeft size={28} />
        </button>
      )}

      <div
        ref={scrollWrapperRef}
        className={`modal-content-wrapper${isTallImage ? ' modal-content-wrapper--tall' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onScroll={isTallImage ? updateScrollInfo : undefined}
        style={
          originalSize
            ? {
                maxWidth: '96vw',
                maxHeight: '90vh',
                overflow: 'auto',
                overscrollBehavior: 'contain',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                padding: '4px',
              }
            : undefined
        }
      >
        <span
          className="modal-close"
          onClick={onClose}
          style={
            isTallImage || originalSize
              ? { position: 'fixed', top: '16px', right: '24px', zIndex: 2005 }
              : undefined
          }
        >
          &times;
        </span>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            className="modal-content"
            src={activeSrc}
            alt="Full view"
            onLoad={(e) => {
              if (originalSize) return;
              const { naturalWidth, naturalHeight } = e.currentTarget;
              if (naturalWidth > 0 && naturalHeight / naturalWidth > 2.2) {
                setIsTallImage(true);
                requestAnimationFrame(updateScrollInfo);
              }
            }}
            style={
              originalSize
                ? {
                    maxWidth: 'none',
                    maxHeight: 'none',
                    width: 'auto',
                    height: 'auto',
                    margin: 0,
                  }
                : isTallImage
                ? {
                    maxHeight: 'none',
                    width: 'min(88vw, 900px)',
                    maxWidth: '100%',
                    height: 'auto',
                  }
                : undefined
            }
          />
          <ImageLinkOverlays links={activeLinks} />
        </div>
      </div>

      {isTallImage && scrollInfo.scrollable && (
        <div
          ref={trackRef}
          onClick={handleTrackClick}
          aria-label="이미지 스크롤 막대"
          style={{
            position: 'fixed',
            top: '68px',
            right: '18px',
            width: '10px',
            height: 'calc(95vh - 88px)',
            borderRadius: '9999px',
            backgroundColor: 'rgba(255, 255, 255, 0.16)',
            zIndex: 2004,
            cursor: 'pointer',
          }}
        >
          <div
            onMouseDown={handleThumbMouseDown}
            style={{
              position: 'absolute',
              top: `${scrollInfo.topPercent}%`,
              left: 0,
              width: '100%',
              height: `${scrollInfo.heightPercent}%`,
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.78)',
              boxShadow: '0 0 6px rgba(0, 0, 0, 0.45)',
              cursor: 'grab',
            }}
          />
        </div>
      )}

      {canGoNext && (
        <button
          type="button"
          aria-label="다음 이미지"
          onClick={handleNext}
          style={{ ...navButtonStyle, right: '16px' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.9)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.65)';
          }}
        >
          <ChevronRight size={28} />
        </button>
      )}

      {hasMultiple && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1002,
            padding: '6px 14px',
            borderRadius: '9999px',
            backgroundColor: 'rgba(17, 24, 39, 0.72)',
            color: '#ffffff',
            fontSize: '0.88rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            backdropFilter: 'blur(6px)',
          }}
        >
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
};

export default ImageModal;
