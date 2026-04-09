'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useOrderStore } from '@/lib/store';
import { CheckCircle2, Package, Truck, Printer, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id');
  const orders = useOrderStore((state) => state.orders);
  
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h1 className="text-2xl font-bold uppercase tracking-tighter">Order Not Found</h1>
        <Link href="/" className="mt-4 text-brand-orange font-bold uppercase underline">Return Home</Link>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Success Hero */}
      <div className="text-center space-y-6 mb-16 no-print">
        <div className="inline-flex p-6 bg-brand-green/10 rounded-full">
          <CheckCircle2 className="w-16 h-16 text-brand-green" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">Thank You.</h1>
          <p className="text-gray-500 font-medium">Your order <span className="text-brand-black font-bold">#{order.id}</span> has been confirmed.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={handlePrint}
            className="flex items-center space-x-2 bg-brand-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-orange transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Invoice</span>
          </button>
          <Link 
            href="/products"
            className="flex items-center space-x-2 border-2 border-brand-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-all"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Invoice Content */}
      <div className="bg-white border-2 border-brand-black p-8 md:p-12 shadow-xl print:shadow-none print:border-none invoice-container">
        <div className="flex justify-between items-start border-b-4 border-brand-black pb-8 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold tracking-tighter uppercase">Bazar-X</h2>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">High-Fidelity E-Commerce Demo</p>
          </div>
          <div className="text-right">
            <h3 className="text-sm font-bold uppercase tracking-widest">Invoice</h3>
            <p className="text-xs text-gray-500 mt-1">Order Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            <p className="text-xs font-bold text-brand-orange mt-1">#{order.id}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Customer Details</h4>
            <div className="space-y-1">
              <p className="font-bold text-sm uppercase">{order.customerInfo.fullName}</p>
              <p className="text-sm text-gray-600">{order.customerInfo.email}</p>
              <p className="text-sm text-gray-600">{order.customerInfo.phone}</p>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Shipping Destination</h4>
            <div className="space-y-1">
              <p className="text-sm text-gray-600">{order.customerInfo.address}</p>
              <p className="text-sm font-bold uppercase">{order.customerInfo.city}, {order.customerInfo.postalCode}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-12">
          <table className="w-full text-left order-collapse">
            <thead>
              <tr className="border-b-2 border-brand-black">
                <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</th>
                <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">Qty</th>
                <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Unit Price</th>
                <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {order.items.map((item, i) => (
                <tr key={i}>
                  <td className="py-6">
                    <p className="font-bold text-sm uppercase">{item.product.name}</p>
                    {item.selectedVariants && (
                       <p className="text-[10px] text-gray-400 uppercase font-bold mt-1">
                          {Object.entries(item.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(' | ')}
                       </p>
                    )}
                  </td>
                  <td className="py-6 text-sm font-bold text-center">{item.quantity}</td>
                  <td className="py-6 text-sm font-medium text-right">৳{(item.product.salePrice || item.product.price).toLocaleString()}</td>
                  <td className="py-6 text-sm font-bold text-right">৳{((item.product.salePrice || item.product.price) * item.quantity).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end pt-8 border-t-2 border-brand-black">
          <div className="w-full md:w-64 space-y-4">
            <div className="flex justify-between text-xs font-bold uppercase text-gray-500">
               <span>Subtotal</span>
               <span>৳{order.total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs font-bold uppercase text-brand-green">
               <span>Shipping</span>
               <span>FREE</span>
            </div>
            <div className="flex justify-between text-xl font-display font-bold uppercase pt-4 border-t border-gray-100">
               <span>Total (BDT)</span>
               <span className="text-brand-orange">৳{order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Payment Meta */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center bg-gray-50 p-6 space-y-4 md:space-y-0">
           <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white flex items-center justify-center text-xs font-bold uppercase border border-gray-200">
                 {order.paymentInfo.method.substring(0, 2)}
              </div>
              <div>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Payment Via</p>
                 <p className="text-sm font-bold uppercase">{order.paymentInfo.method}</p>
              </div>
           </div>
           {order.paymentInfo.transactionId && (
             <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Transaction ID</p>
                <p className="text-sm font-bold uppercase font-mono">{order.paymentInfo.transactionId}</p>
             </div>
           )}
           <div className="flex items-center space-x-2 text-brand-green">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Verified Merchant</span>
           </div>
        </div>
      </div>

      <div className="mt-12 text-center no-print">
         <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">Bazar-X Ltd. Demo Environment</p>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center uppercase font-bold">Loading Order Details...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
