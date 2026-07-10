import type { CartItem } from "./CartItem";

export interface Order {
  id: number;
  name: string;
  mobile: string;
  address: string;
  paymentMode: string;
  amount: number;
  date: string;
  items: CartItem[];
}