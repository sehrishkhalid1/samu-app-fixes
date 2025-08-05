export interface Dimensions {
  height: number;
  width: number;
  ratio: number;
  length: number;
}

export interface ImageItem {
  id: string;
  type: string;
  ext: string;
  classification: string;
  thumbnailUrl: string;
  originalUrl: string;
  dimensions: Dimensions;
  isPublic: boolean;
  owner: string;
  viewers: string[];
  uploadId: string;
}

export interface Vendor {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  imageId: ImageItem;
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  imageId: ImageItem;
  vendorId: Vendor;
  productsCount: number;
}

export interface GetAllCollectionsResponseBody {
  collections: Collection[];
}

export interface GetAllCollectionsErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type GetAllCollectionsResponse =
  | GetAllCollectionsResponseBody
  | GetAllCollectionsErrorBody;
