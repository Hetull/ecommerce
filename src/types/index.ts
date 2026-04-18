export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  discount?: number;
}
export interface CartItem extends Product {
  qty: number;
}
