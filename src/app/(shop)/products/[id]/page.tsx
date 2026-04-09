'use client';

import { useParams, useRouter } from 'next/navigation';
import { useInventoryStore, useCartStore } from '@/lib/store';
import Image from 'next/image';
import { useState } from 'react';
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const products = useInventoryStore((state) => state.products);
  const addItem = useCartStore((state) => state.addItem);
  
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
        <button onClick={() => router.push('/products')} className="mt-4 text-brand-orange font-bold uppercase underline">Back to Shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({ 
      productId: product.id, 
      quantity,
      selectedVariants 
    });
    // Optional: Transition to cart or show success
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden border border-gray-200">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          {/* Thumbnails (Mocked) */}
          <div className="grid grid-cols-4 gap-4">
            {Array(4).fill(product.images[0]).map((img, i) => (
              <div key={i} className={`relative aspect-square bg-gray-100 border ${i === 0 ? 'border-brand-orange' : 'border-gray-200'}`}>
                <Image src={img} alt={`${product.name} ${i}`} fill className="object-cover opacity-60 hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex flex-col h-full">
          <div className="flex-grow space-y-8">
            <div>
              <p className="text-brand-orange font-bold text-xs uppercase tracking-[0.2em] mb-2">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter leading-tight uppercase">
                {product.name}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-brand-black">৳{product.salePrice?.toLocaleString() || product.price.toLocaleString()}</span>
              {product.salePrice && (
                <span className="text-xl text-gray-400 line-through">৳{product.price.toLocaleString()}</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
              {product.description}
            </p>

            {/* Variants */}
            {product.variants && product.variants.map((v) => (
              <div key={v.id} className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900">{v.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedVariants(prev => ({ ...prev, [v.name]: opt }))}
                      className={`px-4 py-2 text-xs font-bold uppercase border-2 transition-all ${
                        selectedVariants[v.name] === opt 
                          ? 'border-brand-orange bg-brand-orange text-white' 
                          : 'border-gray-200 hover:border-brand-black'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="flex flex-col space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900">Quantity</h4>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border-2 border-brand-black">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2 hover:bg-gray-100 font-bold">-</button>
                  <span className="px-4 font-bold w-12 text-center border-x-2 border-brand-black">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-2 hover:bg-gray-100 font-bold">+</button>
                </div>
                <p className="text-[10px] font-bold uppercase text-gray-400">
                  {product.stock} Units In Stock
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={handleAddToCart}
                className="flex-grow bg-brand-black text-white py-4 px-8 text-sm font-bold uppercase tracking-widest hover:bg-brand-orange transition-all flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add To Experience</span>
              </button>
              <button className="p-4 border-2 border-brand-black hover:bg-brand-black hover:text-white transition-all">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="mt-12 pt-12 border-t border-gray-100 grid grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
               <Truck className="w-5 h-5 text-brand-orange" />
               <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest">Fast Delivery</h5>
                  <p className="text-[10px] text-gray-400">Inside Dhaka in 24-48 hours.</p>
               </div>
            </div>
            <div className="flex items-start space-x-3">
               <ShieldCheck className="w-5 h-5 text-brand-orange" />
               <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout</h5>
                  <p className="text-[10px] text-gray-400">Verified bKash/Nagad gateway.</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications / Detail Sections */}
      <div className="mt-24 space-y-12">
        <div className="border-b-2 border-brand-black inline-block">
          <h2 className="text-2xl font-display font-bold tracking-tighter uppercase pb-2">Technical Specifications</h2>
        </div>
        
        <div className="max-w-3xl">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100">
              {product.specifications ? Object.entries(product.specifications).map(([key, value]) => (
                <tr key={key}>
                  <td className="py-4 font-bold uppercase tracking-widest text-[10px] text-gray-400 w-1/3">{key}</td>
                  <td className="py-4 font-medium">{value}</td>
                </tr>
              )) : (
                <tr><td className="py-4 text-gray-400 italic">No detailed specifications available for this item.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
