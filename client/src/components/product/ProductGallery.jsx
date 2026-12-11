import { useState } from 'react';

export function ProductGallery({ images, productName }) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-4/3 w-full overflow-hidden rounded-xl bg-[#EEF2EC]">
        <img src={images[activeImage]} alt={productName} className="h-full w-full object-cover" />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveImage(i)}
              className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                i === activeImage ? 'border-[#3D5A45]' : 'border-transparent'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
