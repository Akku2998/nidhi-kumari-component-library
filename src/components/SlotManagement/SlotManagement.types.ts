export type Product = {
  name: string;
  sku: string;
  qty: number; // stock or available qty
  price: number;
};

export type ProductWithSelection = Product & {
  selectedQty: number;
};

export type Slot = {
  maxQty: number;
  minQty: number;
  description: string;
  type: string;
  products: Product[];
};

export type SlotWithSelection = Omit<Slot, "products"> & {
  products: ProductWithSelection[];
};
