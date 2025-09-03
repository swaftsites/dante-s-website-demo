export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  image: string;
  inStock: boolean;
  minOrderQty: number;
  brand: string;
  model: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  companyName: string;
  contactName: string;
}