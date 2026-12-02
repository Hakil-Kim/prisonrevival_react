import React, { useEffect } from 'react';
import ImageLinkOverlays from './ImageLinkOverlays';

const ImageModal = ({ src, links, onClose }) => {
  useEffect(() => {
    if (src) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div className="modal" style={{ display: 'flex' }} onClick={onClose}>
      <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close" onClick={onClose}>&times;</span>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img 
            className="modal-content" 
            src={src} 
            alt="Full view" 
          />
          <ImageLinkOverlays links={links} />
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
