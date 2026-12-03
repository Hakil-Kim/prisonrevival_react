import React, { useEffect, useState } from 'react';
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
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const hasImageList = Array.isArray(images) && images.length > 0;

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, images, src]);

  const activeSrc = hasImageList ? images[currentIndex] : src;
  const activeLinks = hasImageList
    ? (imageLinksMap?.[activeSrc] || links)
    : links;

  const hasMultiple = hasImageList && images.length > 1;
  const canGoPrev = hasMultiple && currentIndex > 0;
  const canGoNext = hasMultiple && currentIndex < images.length - 1;

  useEffect(() => {
    if (activeSrc) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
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

    return () => {
      document.body.style.overflow = 'auto';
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

  return (
    <div className="modal" style={{ display: 'flex' }} onClick={onClose}>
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

      <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close" onClick={onClose}>&times;</span>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            className="modal-content"
            src={activeSrc}
            alt="Full view"
          />
          <ImageLinkOverlays links={activeLinks} />
        </div>
      </div>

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
