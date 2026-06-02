'use client';

import { useEffect, useRef } from 'react';

export const Grain = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const imageData = ctx.createImageData(256, 256);

    for (let i = 0; i < imageData.data.length; i += 4) {
      const v = Math.floor(Math.random() * 256);
      imageData.data[i] = v;
      imageData.data[i + 1] = v;
      imageData.data[i + 2] = v;
      imageData.data[i + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);

    if (ref.current) {
      ref.current.style.backgroundImage = `url(${canvas.toDataURL()})`;
    }
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0"
      style={{
        zIndex: 9998,
        opacity: 0.03,
        mixBlendMode: 'screen',
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
      }}
    />
  );
};
