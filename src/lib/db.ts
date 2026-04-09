import { useInventoryStore } from './store';
import { MOCK_PRODUCTS } from '@/data/mockData';

/**
 * Initializes the local database if it's empty.
 * This should be called once on the client side (e.g., in a Layout or Page component).
 */
export const initializeDB = () => {
  if (typeof window === 'undefined') return;

  const { products, setProducts } = useInventoryStore.getState();

  // If products are already in storage, don't re-seed
  if (products && products.length > 0) {
    return;
  }

  // Seed with mock data
  setProducts(MOCK_PRODUCTS);
  console.log('✅ Local Database Initialized with Mock Data');
};

/**
 * Resets the local database to factory settings.
 */
export const resetDB = () => {
  if (typeof window === 'undefined') return;
  
  localStorage.clear();
  window.location.reload();
};
