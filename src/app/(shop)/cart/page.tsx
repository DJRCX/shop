'use client';

import { useCartStore, useInventoryStore } from '@/lib/store';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const products = useInventoryStore((state) => state.products);

  // Map cart items to full product data
  const cartWithProducts = items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  }).filter(item => item.product);

  const subtotal = cartWithProducts.reduce((sum, item) => {
    const price = item.product?.salePrice || item.product?.price || 0;
    return sum + (price * item.quantity);
  }, 0);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="inline-flex p-10 bg-gray-50 rounded-full">
          <ShoppingBag className="w-20 h-20 text-gray-200" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold tracking-tighter">YOUR CART IS EMPTY</h1>
          <p className="text-sm text-gray-500 max-w-xs mx-auto">Looks like you haven&apos;t added any Premium items yet.</p>
        </div>
        <Link 
          href="/products" 
          className="inline-block bg-brand-black text-white px-12 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-orange transition-all"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-5xl font-display font-bold tracking-tighter uppercase">Shopping Bag</h1>
        <p className="text-xs font-bold text-brand-orange mt-2 uppercase tracking-widest">{items.length} Unique Items</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart List */}
        <div className="lg:col-span-2 space-y-8">
          {cartWithProducts.map((item) => (
            <div key={`${item.productId}-${JSON.stringify(item.selectedVariants)}`} className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8 pb-8 border-b border-gray-100 group">
              {/* Image */}
              <div className="relative w-32 h-40 bg-gray-100 overflow-hidden border border-gray-100 flex-shrink-0">
                <Image 
                  src={item.product?.images[0] || ''} 
                  alt={item.product?.name || ''} 
                  fill 
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-grow space-y-1">
                <Link href={`/products/${item.productId}`} className="text-lg font-bold hover:text-brand-orange transition-colors">
                  {item.product?.name}
                </Link>
                <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase text-gray-400">
                  <span>{item.product?.category}</span>
                  {item.selectedVariants && Object.entries(item.selectedVariants).map(([k, v]) => (
                    <span key={k} className="before:content-['|'] before:mx-2">{k}: {v}</span>
                  ))}
                </div>
                
                <div className="flex items-center space-x-6 pt-4">
                  <div className="flex items-center border border-brand-black">
                    <button 
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1), item.selectedVariants)}
                      className="p-1 hover:bg-gray-100"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity + 1, item.selectedVariants)}
                      className="p-1 hover:bg-gray-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.productId, item.selectedVariants)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="text-right flex-shrink-0">
                <p className="text-lg font-bold">৳{((item.product?.salePrice || item.product?.price || 0) * item.quantity).toLocaleString()}</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold">৳{(item.product?.salePrice || item.product?.price || 0).toLocaleString()} / Unit</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:w-96 space-y-8">
          <div className="bg-white border-4 border-brand-black p-8 sticky top-32">
            <h3 className="text-2xl font-display font-bold tracking-tighter uppercase mb-8 border-b-4 border-brand-black pb-4">
              Order Summary
            </h3>
            
            <div className="space-y-4 text-sm font-bold">
              <div className="flex justify-between">
                <span className="uppercase text-gray-500">Subtotal</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="uppercase text-gray-500">Shipping</span>
                <span className="text-brand-green">FREE</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between text-xl font-display">
                <span className="uppercase">Total (BDT)</span>
                <span className="text-brand-orange">৳{subtotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-12 space-y-4">
              <Link 
                href="/checkout"
                className="w-full bg-brand-black text-white py-4 px-8 text-sm font-bold uppercase tracking-widest hover:bg-brand-orange transition-all flex items-center justify-center group"
              >
                Go to Checkout
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                href="/products"
                className="w-full border-2 border-brand-black py-4 px-8 text-sm font-bold uppercase tracking-widest text-center block hover:bg-gray-50 transition-all"
              >
                Continue Shopping
              </Link>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100 flex items-center space-x-4">
              <div className="flex -space-x-2">
                 <div className="w-8 h-8 rounded-full bg-pink-600 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">bK</div>
                 <div className="w-8 h-8 rounded-full bg-orange-600 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">Na</div>
                 <div className="w-8 h-8 rounded-full bg-purple-700 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">Ro</div>
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">MFS Verified Payments</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
