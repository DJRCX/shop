'use client';

import { useCartStore, useInventoryStore, useOrderStore } from '@/lib/store';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CustomerInfo, Order, CartItem, Product } from '@/lib/types';
import { ArrowLeft, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { MFSMockModal } from '@/components/checkout/MFSMockModal';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const products = useInventoryStore((state) => state.products);
  const addOrder = useOrderStore((state) => state.addOrder);

  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    postalCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'rocket' | 'cod'>('bkash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMFSModalOpen, setIsMFSModalOpen] = useState(false);

  // Map cart items
  const cartWithProducts = items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product: product as Product };
  }).filter(item => item.product);

  const total = cartWithProducts.reduce((sum, item) => {
    const price = item.product.salePrice || item.product.price;
    return sum + (price * item.quantity);
  }, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (paymentMethod === 'cod') {
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        items: cartWithProducts,
        total,
        status: 'pending',
        customerInfo,
        paymentInfo: { method: 'cod', status: 'pending' },
        createdAt: new Date().toISOString(),
      };
      addOrder(newOrder);
      clearCart();
      router.push(`/order-success?id=${newOrder.id}`);
    } else {
      setIsMFSModalOpen(true);
      setIsProcessing(false);
    }
  };

  const handleMFSSuccess = (transactionId: string) => {
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: cartWithProducts,
      total,
      status: 'pending',
      customerInfo,
      paymentInfo: { 
        method: paymentMethod, 
        status: 'completed',
        transactionId,
        paidAmount: total
      },
      createdAt: new Date().toISOString(),
    };
    addOrder(newOrder);
    clearCart();
    setIsMFSModalOpen(false);
    router.push(`/order-success?id=${newOrder.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty.</h1>
        <Link href="/products" className="text-brand-orange font-bold uppercase underline">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/cart" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-brand-black mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Bag
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Form Body */}
        <div className="lg:col-span-2 space-y-12">
          <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-12">
            
            {/* Contact Information */}
            <section className="space-y-6">
              <h2 className="text-2xl font-display font-bold tracking-tighter uppercase border-b-2 border-brand-black pb-2">1. Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <input 
                    required 
                    name="fullName"
                    value={customerInfo.fullName}
                    onChange={handleInputChange}
                    className="w-full border-2 border-gray-100 p-4 text-sm focus:border-brand-black outline-none transition-colors" 
                    placeholder="E.g. Tanvir Hassan" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input 
                    required 
                    type="email"
                    name="email"
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    className="w-full border-2 border-gray-100 p-4 text-sm focus:border-brand-black outline-none transition-colors" 
                    placeholder="tanvir@example.com" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                  <input 
                    required 
                    name="phone"
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    className="w-full border-2 border-gray-100 p-4 text-sm focus:border-brand-black outline-none transition-colors" 
                    placeholder="+880 1XXX-XXXXXX" 
                  />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="space-y-6">
              <h2 className="text-2xl font-display font-bold tracking-tighter uppercase border-b-2 border-brand-black pb-2">2. Shipping Address</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Street Address</label>
                  <input 
                    required 
                    name="address"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    className="w-full border-2 border-gray-100 p-4 text-sm focus:border-brand-black outline-none transition-colors" 
                    placeholder="Sector 7, Uttara, Dhaka" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">City</label>
                    <select 
                      name="city"
                      value={customerInfo.city}
                      onChange={(e) => setCustomerInfo(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full border-2 border-gray-100 p-4 text-sm focus:border-brand-black outline-none transition-colors appearance-none bg-white"
                    >
                      <option>Dhaka</option>
                      <option>Chittagong</option>
                      <option>Sylhet</option>
                      <option>Rajshahi</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Postal Code</label>
                    <input 
                      required 
                      name="postalCode"
                      value={customerInfo.postalCode}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-100 p-4 text-sm focus:border-brand-black outline-none transition-colors" 
                      placeholder="1230" 
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Selection */}
            <section className="space-y-6">
              <h2 className="text-2xl font-display font-bold tracking-tighter uppercase border-b-2 border-brand-black pb-2">3. Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: 'bkash', label: 'bKash Wallet', icon: 'bg-pink-600' },
                  { id: 'nagad', label: 'Nagad Wallet', icon: 'bg-orange-600' },
                  { id: 'rocket', label: 'Rocket Wallet', icon: 'bg-purple-700' },
                  { id: 'cod', label: 'Cash on Delivery', icon: 'bg-gray-800' },
                ].map((method) => (
                  <label 
                    key={method.id}
                    className={`relative p-6 border-4 transition-all cursor-pointer flex items-center space-x-4 ${
                      paymentMethod === method.id ? 'border-brand-black bg-gray-50' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="payment" 
                      className="sr-only" 
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id as any)}
                    />
                    <div className={`w-10 h-10 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white uppercase ${method.icon}`}>
                      {method.id === 'cod' ? 'COD' : method.id.substring(0, 2)}
                    </div>
                    <span className="text-sm font-bold uppercase tracking-wide">{method.label}</span>
                    {paymentMethod === method.id && (
                      <div className="absolute top-2 right-2">
                        <ShieldCheck className="w-5 h-5 text-brand-black" />
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </section>
          </form>
        </div>

        {/* Sidebar Summary */}
        <aside className="lg:col-span-1">
          <div className="sticky top-32 space-y-8">
            <div className="bg-white border-4 border-brand-black p-8">
              <h3 className="text-xl font-display font-bold tracking-tighter uppercase mb-6 border-b-4 border-brand-black pb-2">Summary</h3>
              
              <div className="space-y-4 mb-8">
                {cartWithProducts.map((item) => (
                   <div key={`${item.productId}-${JSON.stringify(item.selectedVariants)}`} className="flex justify-between text-xs">
                      <span className="text-gray-500 truncate pr-4">{item.quantity}x {item.product.name}</span>
                      <span className="font-bold flex-shrink-0">৳{((item.product.salePrice || item.product.price) * item.quantity).toLocaleString()}</span>
                   </div>
                ))}
              </div>

              <div className="space-y-2 text-sm font-bold border-t border-gray-100 pt-4">
                <div className="flex justify-between uppercase text-gray-500">
                  <span>Subtotal</span>
                  <span>৳{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-brand-green uppercase">
                  <span>Delivery</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between text-xl font-display uppercase pt-4">
                  <span>Total</span>
                  <span className="text-brand-orange">৳{total.toLocaleString()}</span>
                </div>
              </div>

              <button 
                form="checkout-form"
                type="submit"
                disabled={isProcessing}
                className="w-full mt-8 bg-brand-black text-white py-4 px-8 text-sm font-bold uppercase tracking-widest hover:bg-brand-orange transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : paymentMethod === 'cod' ? 'Place Order' : `Pay with ${paymentMethod}`}
              </button>
            </div>

            {/* Trust Info */}
            <div className="p-6 bg-gray-50 space-y-4 text-[10px] uppercase font-bold tracking-widest text-gray-400">
               <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4" />
                  <span>Free tracked shipping</span>
               </div>
               <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Encrypted data simulation</span>
               </div>
            </div>
          </div>
        </aside>
      </div>

      <MFSMockModal 
        isOpen={isMFSModalOpen}
        provider={paymentMethod !== 'cod' ? paymentMethod : 'bkash'}
        amount={total}
        onClose={() => setIsMFSModalOpen(false)}
        onSuccess={handleMFSSuccess}
      />
    </div>
  );
}
