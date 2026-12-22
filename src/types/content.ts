export interface ProductScreenshot {
  id: string;
  title: string;
  caption: string;
  module: string;
  platform: "Windows" | "Android" | "iOS";
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface DocFrontmatter {
  title: string;
  description: string;
  category: string;
  order: number;
  updatedAt?: string;
}

export interface DocArticleMeta extends DocFrontmatter {
  slug: string;
}

export interface DocArticle extends DocArticleMeta {
  content: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategoryId;
  featured?: boolean;
}

export type FaqCategoryId =
  | "umum"
  | "unduhan"
  | "instalasi"
  | "fitur"
  | "pembayaran"
  | "keamanan"
  | "backup"
  | "troubleshooting";

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  description: string;
}
