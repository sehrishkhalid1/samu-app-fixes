interface Response {
  sections: (ProductCollectionGrid | ItemGrid)[];
}

interface ProductCollectionGrid {
  type: 'product-collection-grid';
  style: 'icon';
  title: string;
  columns: number;
  items: ProductGridItem[];
}

interface ItemGrid {
  type: 'item-grid';
  style: 'card';
  title: string;
  columns: number;
  items: GridItem[];
}

export interface ProductGridItem {
  title: string;
  icon: string;
  query: {tags: string[]};
}

interface GridItem {
  title: string;
  icon: string;
  link: string;
}

interface ApiError {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

// Define the union type for the API response and export it
export type GetExploreResponse = Response | ApiError;
