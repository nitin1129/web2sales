import React from 'react';

// GMDS brand mark, served from apps/web/public/logo.png.
const LOGO_SRC = '/logo.png';

const BirdLogo = ({
  className = 'h-12 w-12',
  title = 'GMDS Technologies',
  src,
  draggable = false
}) => {
  const resolvedSrc = src || LOGO_SRC;

  return (
    <img
      src={resolvedSrc}
      alt={title}
      className={`rounded-[13%] ${className}`}
      draggable={draggable}
    />
  );
};

export default BirdLogo;
