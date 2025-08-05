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

export type productItem = {
  id: string;
  name: string;
  images: imageItem[];
  description: string;
  price: number;
};

export type searchAllResponseBody = {
  id: string;
  name: string;
  image: imageItem[];
  rate: string;
  followers: string;
  hour: string;
  distance: string;
  products: productItem[];
};
