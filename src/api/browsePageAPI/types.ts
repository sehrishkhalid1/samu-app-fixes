type imageItem = {
  id: string;
  type: string;
  ext: string;
  classification: string;
  thumbnailUrl: string;
  originalUrl: string;
  dimensions: {
    height: number;
    width: number;
    ratio: number;
    length: number;
  };
  isPublic: boolean;
  owner: string;
  viewers: string[];
  uploadId: string;
};

type Vendor = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  imageId: imageItem;
};

export type Collection = {
  id: string;
  title: string;
  subtitle: string;
  imageId: imageItem;
  vendorId: Vendor;
  productsCount: number;
};

export type Store = {
  vendorId: Vendor;
  status: string;
  name: string;
  address: {
    street: string;
    city: string;
    province: string;
    country: string;
    zip: string;
  };
  hours: {
    tz: string;
    monday: {
      opensAt: number;
      closesAt: number;
    };
    tuesday: {
      opensAt: number;
      closesAt: number;
    };
    wednesday: {
      opensAt: number;
      closesAt: number;
    };
    thursday: {
      opensAt: number;
      closesAt: number;
    };
    friday: {
      opensAt: number;
      closesAt: number;
    };
    saturday: {
      opensAt: number;
      closesAt: number;
    };
    sunday: {
      opensAt: number;
      closesAt: number;
    };
  };
  cancelationPolicy: string;
  id: string;
  image: imageItem;
};

export interface BrowsePageResponseBody {
  json(): unknown;
  collections: Collection[];
  stores: Store[];
}
