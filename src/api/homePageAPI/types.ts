interface Response {
  sections: Section[];
}

type Section = ItemCarousel | ProductCollectionGrid | StoreCarousel;

export interface ItemCarousel {
  type: 'item-carousel';
  style: 'badge';
  items: CarouselItem[];
}

interface ProductCollectionGrid {
  type: 'product-collection-grid';
  style: 'icon';
  items: ProductItem[];
}

export interface StoreCarousel {
  type: 'store-carousel';
  title: string;
  stores: StoreItems[];
  query: {tags: string[]};
}

export interface CarouselItem {
  title: string;
  icon: string;
  link: string;
}

interface ProductItem {
  title: string;
  icon: string;
  query: {tags: string[]};
}

export interface StoreItems {
  status: 'auto' | 'unlisted' | 'open' | 'closed';
  name: string;
  address: Address;
  icon: string;
}

interface Address {
  street: string;
  city: string;
  province: string;
  country: string;
  zip: string;
}

interface ApiError {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

// Now, let's define the union type for the API response and export it
export type GetHomeResponse = Response | ApiError;
