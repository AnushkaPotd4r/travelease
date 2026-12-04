import { useState, useEffect } from "react";

export default function TravelImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  priority = false,
  lazy = false,
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setUsedFallback(false);
  }, [src]);

  const handleError = () => {
    if (!usedFallback && fallbackSrc) {
      setUsedFallback(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading={priority ? undefined : lazy ? "lazy" : undefined}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      onError={handleError}
    />
  );
}
