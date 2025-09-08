import { FooterProps } from "@/components/Footer/types";

export interface LayoutData {
  data?: {
    createdAt: string;
    documentId: string;
    footer: FooterProps;
    id: number;
    locale: string;
    localizations: string[];
    publishedAt: string;
    updatedAt: string;
  };
}
