export interface product {
  id: number;
  product_name: string;
  price: number;
  unit: string;
  image: string;
}

export interface shop {
  id: number;
  shop_name: string;
  rate: number;
  followers: string;
  hours: string;
  distance: string;
  image: string;
  products: product[];
}

export interface tab {
  name: string;
  value: string;
}

export const pageContentData: shop[] = [
  {
    id: 1,
    shop_name: "McDonald's",
    rate: 4.8,
    followers: '500+',
    hours: '25~40min',
    distance: '2.3mi',
    image: require('@assets/images/categories/shop_mcdonald.png'),
    products: [
      {
        id: 1,
        product_name: 'Coca Cola Zero Sugar 1.5L',
        price: 99.99,
        unit: '₦',
        image: require('@assets/images/categories/product_ice_cream.png'),
      },
      {
        id: 2,
        product_name: "Ben&Jerry's Ice Cream 500g",
        price: 99.99,
        unit: '₦',
        image: require('@assets/images/categories/product_ice_cream.png'),
      },
      {
        id: 3,
        product_name: "Lay's Classic Potato Chips",
        price: 99.99,
        unit: '₦',
        image: require('@assets/images/categories/product_ice_cream.png'),
      },
      {
        id: 4,
        product_name: "M&M's Mint Ice Cream...",
        price: 99.99,
        unit: '₦',
        image: require('@assets/images/categories/product_ice_cream.png'),
      },
    ],
  },
  {
    id: 2,
    shop_name: 'KUKU CAFE',
    rate: 4.8,
    followers: '500+',
    hours: '25-40min',
    distance: '2.3mi',
    image: require('@assets/images/categories/shop_mcdonald.png'),
    products: [
      {
        id: 5,
        product_name: "M&M's Mint Ice Cream...",
        price: 99.99,
        unit: '₦',
        image: require('@assets/images/categories/product_ice_cream.png'),
      },
    ],
  },
];

export const tabData: tab[] = [
  {name: 'All', value: 'all'},
  {name: 'Groceries', value: 'groceries'},
  {name: 'Restaurants', value: 'restaurants'},
];
