import { useEffect, useState } from "react";

import type { GalleryImage, ImagesProps } from "../../utils/interfaces/gallery";
import Masonry from "react-masonry-css";

const GRID_WIDTHS = [360, 640, 900];
const GRID_MAX_HEIGHT = 1080;

function resizeImage(src: string, width: number, height?: number) {
  const dimensions = height ? `w_${width},h_${height}` : `w_${width}`;
  return src.replace("/image/upload/", `/image/upload/c_limit,${dimensions}/`);
}

function gridSources({ src, width, height }: GalleryImage) {
  // Keep very tall photos within the grid's pixel budget without cropping them.
  const widthAtMaxHeight = Math.max(1, Math.floor((width * GRID_MAX_HEIGHT) / height));
  const maxWidth = Math.min(width, widthAtMaxHeight);
  const sizes = [...new Set(GRID_WIDTHS.map((size) => Math.min(size, maxWidth)))];

  return {
    src: resizeImage(src, sizes[sizes.length - 1]),
    srcSet: sizes.map((size) => `${resizeImage(src, size)} ${size}w`).join(", "),
  };
}

const Images = ({ images, alt }: ImagesProps) => {
  const [openImage, setOpenImage] = useState<string | null>(null);

  useEffect(() => {
    const closeOnScroll = () => setOpenImage(null);
    window.addEventListener("scroll", closeOnScroll);
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, []);

  return (
    <>
      {openImage && (
        <div
          onClick={() => setOpenImage(null)}
          className="bg-secondary fixed z-50 top-0 left-0 w-full h-screen"
        >
          <span className="fixed right-0 top-0 text-6xl md p-12 cursor-pointer">
            X
          </span>

          <img
            src={openImage}
            alt={alt}
            className="object-contain h-full w-full p-16"
          />
        </div>
      )}

      {images.length ? (
        <>
          {/* @ts-ignore */}
          <Masonry
            breakpointCols={{
              default: 3,
              1024: 2,
              768: 1,
            }}
            className="flex w-auto"
            columnClassName="bg-clip-padding"
          >
            {images.map((image) => (
              <img
                key={image.src}
                {...gridSources(image)}
                sizes="(max-width: 768px) calc(100vw - 16px), (max-width: 1024px) calc(50vw - 16px), calc(33.33vw - 16px)"
                width={image.width}
                height={image.height}
                alt={alt}
                loading="lazy"
                decoding="async"
                onClick={() => setOpenImage(resizeImage(image.src, 1200, 1400))}
                className="w-full p-2 cursor-pointer"
              />
            ))}
          </Masonry>
          <h5 className="text-center py-8">More images will be added soon!</h5>
        </>
      ) : (
        <h4 className="text-center py-8">Images will be added soon!</h4>
      )}
    </>
  );
};

export default Images;
