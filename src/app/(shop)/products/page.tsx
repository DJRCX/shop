'use client';

import { Suspense } from 'react';
import { useInventoryStore } from '@/lib/store';
import { ProductCard } from '@/components/shop/ProductCard';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const products = useInventoryStore((state) => state.products);
  
  const categoryFilter = searchParams.get('category');
  const sortFilter = searchParams.get('sort') || 'newest';

  // Apply Filters
  let filteredProducts = [...products];

  if (categoryFilter) {
    filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
  }

  // Apply Sorting
  if (sortFilter === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortFilter === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else {
    filteredProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tighter uppercase">
            {categoryFilter || 'All Products'}
          </h1>
          <p className="text-xs font-bold text-brand-orange mt-1 uppercase tracking-widest">
            {filteredProducts.length} items found
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative group">
            <button className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest border-2 border-brand-black px-4 py-2 hover:bg-brand-black hover:text-white transition-all">
              <span>Sort By: {sortFilter.replace('-', ' ')}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {/* Simple Sort Dropdown */}
            <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30 w-48 py-2">
              <a href="?sort=newest" className="block px-4 py-2 text-xs font-bold uppercase hover:bg-gray-100">Newest</a>
              <a href="?sort=price-low" className="block px-4 py-2 text-xs font-bold uppercase hover:bg-gray-100">Price: Low to High</a>
              <a href="?sort=price-high" className="block px-4 py-2 text-xs font-bold uppercase hover:bg-gray-100">Price: High to Low</a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 flex items-center">
              <SlidersHorizontal className="w-4 h-4 mr-2" /> Categories
            </h3>
            <div className="space-y-2">
              {['Fashion', 'Electronics', 'Digital', 'Home', 'Lifestyle'].map((cat) => (
                <a 
                  key={cat}
                  href={`/products?category=${cat}`} 
                  className={`block text-xs font-bold uppercase tracking-tighter hover:text-brand-orange transition-colors ${categoryFilter === cat ? 'text-brand-orange' : 'text-gray-500'}`}
                >
                  {cat}
                </a>
              ))}
              <a href="/products" className="block text-xs font-bold uppercase tracking-tighter text-gray-400 hover:text-brand-black pt-2">Clear All</a>
            </div>
          </div>

          <div className="bg-brand-black p-6 text-white space-y-4 rounded-sm">
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-orange">Need Help?</h4>
            <p className="text-[10px] leading-relaxed text-gray-400">
              Our support team is available from 10 AM to 8 PM (BST).
            </p>
            <button className="w-full py-2 border border-white/20 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all">
              Contact Us
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
              <div className="p-6 bg-gray-50 rounded-full">
                <SlidersHorizontal className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-display font-bold">NO PRODUCTS FOUND</h3>
              <p className="text-sm text-gray-500 max-w-xs">We couldn&apos;t find any products matching your current filters.</p>
              <a href="/products" className="bg-brand-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest">
                Browse All
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Catalog() {
  return (
    <Suspense fallback={<div className="p-20 text-center font-bold">LOADING BAZAR-X...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
