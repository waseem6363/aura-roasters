import { GrindSize, Product, RoastLevel, WeightOption } from './data/catalog';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'subscriptions'
  | 'about'
  | 'faq'
  | 'contact';

export interface CartItem {
  key: string;
  product: Product;
  roast?: RoastLevel;
  grind?: GrindSize;
  weight?: WeightOption;
  unitPrice: number;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  detail?: string;
}
