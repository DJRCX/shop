import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product, CartItem, Order, CustomerInfo } from './types';

// Inventory Store
interface InventoryStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  updateStock: (productId: string, quantity: number) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
}

export const useInventoryStore = create<InventoryStore>()(
  persist(
    (set) => ({
      products: [],
      setProducts: (products) => set({ products }),
      updateStock: (productId, quantity) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, stock: Math.max(0, p.stock - quantity) } : p
          ),
        })),
      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (product) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === product.id ? product : p)),
        })),
      deleteProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        })),
    }),
    {
      name: 'bazarx-inventory',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Cart Store
interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variants?: Record<string, string>) => void;
  updateQuantity: (productId: string, quantity: number, variants?: Record<string, string>) => void;
  clearCart: () => void;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (newItem) =>
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) =>
              item.productId === newItem.productId &&
              JSON.stringify(item.selectedVariants) === JSON.stringify(newItem.selectedVariants)
          );

          if (existingItemIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex].quantity += newItem.quantity;
            return { items: updatedItems };
          }

          return { items: [...state.items, newItem] };
        }),
      removeItem: (productId, variants) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.productId === productId &&
                JSON.stringify(item.selectedVariants) === JSON.stringify(variants)
              )
          ),
        })),
      updateQuantity: (productId, quantity, variants) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId &&
            JSON.stringify(item.selectedVariants) === JSON.stringify(variants)
              ? { ...item, quantity }
              : item
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
    }),
    {
      name: 'bazarx-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Order Store
interface OrderStore {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        })),
    }),
    {
      name: 'bazarx-orders',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Auth Store
interface AuthStore {
  isAdmin: boolean;
  user: CustomerInfo | null;
  loginAdmin: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAdmin: false,
      user: null,
      loginAdmin: () => set({ isAdmin: true }),
      logout: () => set({ isAdmin: false, user: null }),
    }),
    {
      name: 'bazarx-auth',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
