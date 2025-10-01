import React, { useState, useEffect } from "react";

interface CarouselProps {
  images: string[];
}

const AEPImageCarousel: React.FC<CarouselProps> = ({ images }) => {
  const [hovered, setHovered] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!hovered) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [hovered, images.length]);

  return (
    <div
      className="w-full h-full relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setCurrent(0);
      }}
    >
      <img
        src={images[current]}
        alt="AEP Carousel"
        className="w-full h-full object-cover transition-all duration-500"
        style={{ zIndex: 1 }}
      />
      {images.length > 1 && hovered && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`w-2 h-2 rounded-full ${idx === current ? "bg-primary" : "bg-gray-300"} inline-block`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AEPImageCarousel;
