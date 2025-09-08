import { ImageData } from "@/types";

export interface FooterProps {
  id: number;
  social_links: SocialLink[];
}

export interface SocialLink {
  id: number;
  link: string;
  image: ImageData;
}
