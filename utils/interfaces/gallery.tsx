export interface GalleryImage {
  width: number;
  height: number;
  src: string;
}

export interface GalleryProps {
  name: string;
  tagline: string;
  images: GalleryImage[];
}

export interface ImagesProps {
  alt: string;
  images: GalleryImage[];
}
