export type PageContentId = string;

export interface PageContent {
  id: PageContentId;
  sections: AnyPageSection[];
}

export type PageSectionType =
  | 'image-carousel'
  | 'image-slider'
  | 'image-banner'
  | 'icon-grid'
  | 'product-carousel';

export type AnyPageSection =
  | ImageCarouselPageSection
  | ImageSliderPageSection
  | ImageBannerPageSection
  | IIconGridPageSection
  | ProductCarouselPageSection;

export const Vendor: string = 'vendor';
export const Product: string = 'product';
export const Collection: string = 'collection';
export interface IconGridPageSectionItemContent {
  type: string; // 'vendor' | 'product' | 'collection'
  id: string;
}

export interface IconGridPageSectionItem {
  image: string;
  title: string;
  link: string;
  content?: IconGridPageSectionItemContent;
}

export const IconGrid: string = 'icon-grid';
export interface IIconGridPageSection {
  type: string; // 'icon-grid'
  items: IconGridPageSectionItem[];
}

export interface ImageComponent {
  title?: string;
  subtitle?: string;
  media: string;
  link: string;
}

export interface ImageCarouselPageSection {
  type: 'image-carousel';
  items: ImageComponent[];
}

export interface ImageSliderPageSection {
  type: 'image-slider';
  items: ImageComponent[];
}

export interface ImageBannerPageSection {
  type: 'image-banner';
  image: ImageComponent;
}

export interface ProductCarouselPageSection {
  type: 'product-carousel';
  title: string;
  query: string;
}
