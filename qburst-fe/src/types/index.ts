export type Maybe<T> = T | undefined | null;

export enum AlignmentPositions {
  vertical = "vertical",
  horizontal = "horizontal"
}

export enum AlignmentTypes {
  left = "left",
  right = "right",
  center = "center",
  top = "top",
  bottom = "bottom",
  start = "start",
  end = "end",
  flexStart = "flex-start",
  flexEnd = "flex-end",
  stretch = "stretch"
}

export enum FontSizes {
  heading1 = "heading1",
  sectionText1 = "sectionText1",
  bodyText1 = "bodyText1"
}

export enum FontWeight {
  extraBold = "extraBold",
  semiBold = "semiBold",
  bold = "bold",
  sectionHeadingsLink = "sectionHeadingsLink",
  bodyText1 = "bodyText1",
  bodyText2 = "bodyText2"
}

export interface ImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string | null;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
}

export interface ImageData {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string;
  caption: string;
  width: number;
  height: number;
  formats: {
    thumbnail?: ImageFormat;
    small?: ImageFormat;
    medium?: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}
