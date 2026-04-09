'use client';

import { Product } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ productId: product.id, quantity: 1 });
    // TODO: Add toast notification
  };

  return (
    <Link 
      href={`/products/${product.id}`}
      className="group relative bg-white border border-gray-200 overflow-hidden card-stagger flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.salePrice && (
          <div className="absolute top-2 left-2 bg-brand-orange text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
            Sale
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-white text-brand-black py-2 text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-brand-orange hover:text-white transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-brand-orange font-bold mb-1">
            {product.category}
          </p>
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-brand-orange transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>
        
        <div className="mt-4 flex items-end justify-between">
          <div className="flex flex-col">
            {product.salePrice ? (
              <>
                <span className="text-xs text-gray-400 line-through">৳{product.price.toLocaleString()}</span>
                <span className="text-lg font-bold text-brand-black">৳{product.salePrice.toLocaleString()}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-brand-black">৳{product.price.toLocaleString()}</span>
            )}
          </div>
          <div className="text-gray-400 group-hover:text-brand-orange transition-colors">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </Link>
  );
};
