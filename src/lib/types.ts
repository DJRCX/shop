export type Category = 'Fashion' | 'Electronics' | 'Digital' | 'Home' | 'Lifestyle';

export type ProductVariant = {
  id: string;
  name: string; // e.g., 'Size', 'Color'
  options: string[]; // e.g., ['S', 'M', 'L'], ['Black', 'Navy']
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  salePrice?: number;
  category: Category;
  images: string[];
  stock: number;
  isFeatured?: boolean;
  variants?: ProductVariant[];
  specifications?: Record<string, string>;
  createdAt: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
  selectedVariants?: Record<string, string>;
};

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export type PaymentInfo = {
  method: 'bkash' | 'nagad' | 'rocket' | 'cod';
  transactionId?: string;
  phoneNumber?: string;
  paidAmount?: number;
  status: 'pending' | 'completed' | 'failed';
};

export type CustomerInfo = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

export type Order = {
  id: string;
  items: (CartItem & { product: Product })[];
  total: number;
  status: OrderStatus;
  customerInfo: CustomerInfo;
  paymentInfo: PaymentInfo;
  createdAt: string;
};

export type AuthState = {
  isAdmin: boolean;
  user: CustomerInfo | null;
};
