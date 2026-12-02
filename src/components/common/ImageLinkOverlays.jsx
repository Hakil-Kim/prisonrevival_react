import React from 'react';

const ImageLinkOverlays = ({ links }) => {
  if (!links || links.length === 0) return null;

  return links.map((link, idx) => (
    <a
      key={idx}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label || '관련 링크 열기'}
      title={link.label || link.url}
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'absolute',
        top: link.top,
        left: link.left,
        width: link.width,
        height: link.height,
        display: 'block',
        cursor: 'pointer',
        zIndex: 2,
        borderRadius: '6px'
      }}
    />
  ));
};

export default ImageLinkOverlays;
