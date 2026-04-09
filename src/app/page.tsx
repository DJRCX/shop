'use client';

import { useInventoryStore } from '@/lib/store';
import { ProductCard } from '@/components/shop/ProductCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const products = useInventoryStore((state) => state.products).filter(p => p.isFeatured);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-brand-black text-white">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-transparent z-10" />
          {/* Background image could go here */}
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-8">
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-none">
              REDEFINE <br /> 
              <span className="text-brand-orange italic">COMMERCE.</span>
            </h1>
            <p className="text-lg text-gray-400 font-medium max-w-md">
              The high-fidelity e-commerce experience tailored for the modern Bangladeshi consumer.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="/products" 
                className="bg-brand-orange text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-brand-orange transition-all flex items-center group"
              >
                Shop Now
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold tracking-tighter">FEATURED</h2>
            <p className="text-brand-orange font-bold text-xs uppercase tracking-widest mt-2">Curated for excellence</p>
          </div>
          <Link href="/products" className="text-sm font-bold uppercase tracking-widest border-b-2 border-brand-orange pb-1 hover:text-brand-orange transition-colors">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            // Placeholder skeletons if no products yet
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-gray-100 animate-pulse border border-gray-200" />
            ))
          )}
        </div>
      </section>

      {/* Category Fragments */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
             <Link href="/products?category=Fashion" className="group relative overflow-hidden bg-brand-black md:col-span-2">
                <div className="absolute inset-0 bg-brand-orange/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <div className="absolute bottom-10 left-10 z-20">
                  <h3 className="text-5xl text-white font-display font-bold tracking-tighter">FASHION</h3>
                  <p className="text-brand-orange font-bold uppercase text-xs tracking-widest">Explore Trends</p>
                </div>
             </Link>
             <div className="grid grid-rows-2 gap-4">
                <Link href="/products?category=Electronics" className="group relative overflow-hidden bg-gray-200">
                  <div className="absolute bottom-6 left-6 z-20">
                    <h3 className="text-3xl font-display font-bold tracking-tighter">ELECTRONICS</h3>
                  </div>
                </Link>
                <Link href="/products?category=Digital" className="group relative overflow-hidden bg-white border border-gray-200">
                  <div className="absolute bottom-6 left-6 z-20">
                    <h3 className="text-3xl font-display font-bold tracking-tighter">DIGITAL</h3>
                  </div>
                </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
