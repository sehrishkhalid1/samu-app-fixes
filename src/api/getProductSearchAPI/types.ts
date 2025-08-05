interface Response {
  stores: StoreItems[];
}

export interface StoreItems {
  storeName: string;
  storeStatus: 'auto' | 'open' | 'closed' | 'unlisted'; // add other relevant statuses as needed
  storeImage: ImageInfo;
  products: ProductItems[];
}

interface ImageInfo {
  _id: string;
  type: string;
  ext: string;
  classification: string;
  thumbnailUrl: string;
  originalUrl: string;
  dimensions: Dimensions;
  isPublic: boolean;
  viewerIds: string[];
  uploadId: string;
  createdAt: string;
  updatedAt: string;
}

interface Dimensions {
  height: number;
  width: number;
  ratio: number;
  length: number;
}

export interface ProductItems {
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  images: ImageInfo[];
}

interface ApiError {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

// Define the union type for the API response and export it
export type GetSearchResponse = Response | ApiError;
