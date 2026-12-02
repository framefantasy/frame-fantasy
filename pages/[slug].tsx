import type {
  GetStaticPropsContext,
  GetStaticPropsResult,
  GetStaticPathsResult,
  NextPage,
} from "next";
import Head from "next/head";
import { useRouter } from "next/router";

import { Gallery } from "../components/gallery";
import { COPY, SLUGS } from "../utils/constants/shared";
import { deslugify, toTitleCase } from "../utils/functions";
import type { GalleryImage, GalleryProps } from "../utils/interfaces/gallery";
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";

type GalleryAsset = Pick<
  UploadApiResponse,
  "public_id" | "version" | "format" | "width" | "height"
>;

function galleryImage(asset: GalleryAsset): GalleryImage {
  const { public_id, version, format, width, height } = asset;

  return {
    width,
    height,
    src: cloudinary.url(public_id, {
      version,
      format,
      transformation: [{ quality: "auto:eco" }, { fetch_format: "auto" }],
    }),
  };
}

const WeddingsPage: NextPage<GalleryProps> = (props) => {
  const {
    query: { slug },
  } = useRouter();

  return (
    <>
      <Head>
        <title>{toTitleCase(deslugify(slug as string))} | Frame Fantasy</title>
      </Head>

      <Gallery {...props} />
    </>
  );
};

export default WeddingsPage;

export const getStaticPaths = async (): Promise<GetStaticPathsResult> => {
  try {
    const paths = Object.values(SLUGS).map((slug) => ({
      params: { slug },
    }));

    return { paths, fallback: "blocking" };
  } catch (error) {
    console.log(error);
    return {
      paths: [],
      fallback: "blocking",
    };
  }
};

export async function getStaticProps(
  ctx: GetStaticPropsContext
): Promise<GetStaticPropsResult<GalleryProps>> {
  const slug = Object.values(SLUGS).find((value) => value === ctx.params?.slug);
  if (!slug) {
    return { notFound: true };
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  const images: GalleryImage[] = [];
  let nextCursor: string | undefined;

  // Let errors reach Next.js so a failed refresh keeps the last published gallery.
  do {
    const {
      resources,
      next_cursor,
    }: { resources: GalleryAsset[]; next_cursor?: string } =
      await cloudinary.api.resources({
        resource_type: "image",
        type: "upload",
        prefix: `website/gallery/${slug}/`,
        max_results: 500,
        next_cursor: nextCursor,
      });

    for (const asset of resources) {
      images.push(galleryImage(asset));
    }
    nextCursor = next_cursor;
  } while (nextCursor);

  return {
    props: {
      images,
      name: deslugify(slug),
      tagline: COPY[slug],
    },
    revalidate: 300,
  };
}
