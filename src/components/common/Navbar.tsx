'use client';

import Link from 'next/link';
import { ShoppingCart, Search, Menu, User, ShieldCheck } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useState } from 'react';

export const Navbar = () => {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-display text-2xl font-bold text-brand-orange tracking-tighter">
              BAZAR<span className="text-brand-black">-X</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-sm font-medium hover:text-brand-orange transition-colors">Shop</Link>
            <Link href="/products?category=Fashion" className="text-sm font-medium hover:text-brand-orange transition-colors">Fashion</Link>
            <Link href="/products?category=Electronics" className="text-sm font-medium hover:text-brand-orange transition-colors">Electronics</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/admin" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600 hover:text-brand-blue" title="Admin Panel">
              <ShieldCheck className="w-5 h-5" />
            </Link>
            <Link href="/cart" className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 py-4 px-4 space-y-4">
          <Link href="/products" className="block text-base font-medium">All Products</Link>
          <Link href="/products?category=Fashion" className="block text-base font-medium">Fashion</Link>
          <Link href="/products?category=Electronics" className="block text-base font-medium">Electronics</Link>
          <Link href="/products?category=Digital" className="block text-base font-medium">Digital</Link>
        </div>
      )}
    </nav>
  );
};
