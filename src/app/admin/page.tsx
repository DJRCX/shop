'use client';

import { useState } from 'react';
import { useAuthStore, useOrderStore, useInventoryStore } from '@/lib/store';
import { ShieldCheck, LogIn, TrendingUp, Package, ShoppingCart, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const { isAdmin, loginAdmin } = useAuthStore();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const orders = useOrderStore((state) => state.orders);
  const products = useInventoryStore((state) => state.products);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Admin123') {
      loginAdmin();
    } else {
      setError('Invalid Access Key');
    }
  };

  if (!isAdmin) {
    return (
      <div className="flex-grow flex items-center justify-center p-4 bg-gray-50">
        <div className="bg-white p-12 border-4 border-brand-black w-full max-w-md shadow-2xl">
          <div className="flex flex-col items-center mb-8 space-y-4">
             <div className="p-4 bg-brand-black text-white rounded-full">
                <ShieldCheck className="w-12 h-12" />
             </div>
             <div className="text-center">
                <h1 className="text-3xl font-display font-bold tracking-tighter uppercase">Admin Access</h1>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Secure Backend Entry</p>
             </div>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Access Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-2 border-brand-black p-4 text-center text-xl font-bold tracking-widest outline-none focus:bg-gray-50 transition-all"
                placeholder="••••••••"
              />
              {error && <p className="text-[10px] text-red-600 font-bold uppercase text-center">{error}</p>}
            </div>
            <button className="w-full bg-brand-black text-white py-4 font-bold uppercase tracking-widest hover:bg-brand-orange transition-all flex items-center justify-center space-x-2">
              <LogIn className="w-4 h-4" />
              <span>Verify Entry</span>
            </button>
          </form>
          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
             <p className="text-[10px] text-gray-400 font-bold uppercase">Demo Key: Admin123</p>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const lowStockCount = products.filter(p => p.stock < 10).length;

  return (
    <div className="p-8 md:p-12 space-y-12 bg-white flex-grow">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-display font-bold tracking-tighter uppercase">Dashboard</h1>
          <p className="text-xs font-bold text-brand-orange mt-2 uppercase tracking-widest">Bazar-X Management Console</p>
        </div>
        <div className="hidden md:flex space-x-4">
           <Link href="/admin/inventory" className="text-xs font-bold border-2 border-brand-black px-6 py-2 uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all">Inventory</Link>
           <Link href="/admin/orders" className="text-xs font-bold border-2 border-brand-black px-6 py-2 uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all">Orders</Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-brand-black text-white p-8 space-y-4">
          <div className="flex justify-between items-start">
            <TrendingUp className="w-8 h-8 text-brand-orange" />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Revenue</span>
          </div>
          <p className="text-4xl font-display font-bold tabular-nums">৳{totalRevenue.toLocaleString()}</p>
        </div>

        <div className="border-4 border-brand-black p-8 space-y-4">
          <div className="flex justify-between items-start">
            <ShoppingCart className="w-8 h-8 text-brand-orange" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Orders</span>
          </div>
          <p className="text-4xl font-display font-bold tabular-nums">{orders.length}</p>
        </div>

        <div className="border-4 border-brand-black p-8 space-y-4">
          <div className="flex justify-between items-start">
            <Package className="w-8 h-8 text-brand-orange" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Inventory</span>
          </div>
          <p className="text-4xl font-display font-bold tabular-nums">{products.length}</p>
        </div>

        <div className={`p-8 space-y-4 border-4 ${lowStockCount > 0 ? 'border-red-600 bg-red-50' : 'border-brand-black'}`}>
          <div className="flex justify-between items-start">
            <AlertTriangle className={`w-8 h-8 ${lowStockCount > 0 ? 'text-red-600' : 'text-gray-200'}`} />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stock Alerts</span>
          </div>
          <p className={`text-4xl font-display font-bold tabular-nums ${lowStockCount > 0 ? 'text-red-600' : 'text-brand-black'}`}>{lowStockCount}</p>
        </div>
      </div>

      {/* Quick Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Recent Orders */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-display font-bold tracking-tighter uppercase">Recent Orders</h3>
             <Link href="/admin/orders" className="text-xs font-bold uppercase tracking-widest text-brand-orange hover:underline">See All</Link>
          </div>
          <div className="border border-gray-100 divide-y divide-gray-100">
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-bold text-sm uppercase">{order.customerInfo.fullName}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">{order.id} | {order.status}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">৳{order.total.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="p-8 text-center text-xs text-gray-300 italic uppercase">No orders recorded yet.</p>}
          </div>
        </section>

        {/* Inventory Overview */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-display font-bold tracking-tighter uppercase">Inventory Focus</h3>
             <Link href="/admin/inventory" className="text-xs font-bold uppercase tracking-widest text-brand-orange hover:underline">Manage All</Link>
          </div>
          <div className="grid grid-cols-1 gap-4">
             {products.filter(p => p.stock < 10).slice(0, 3).map(product => (
               <div key={product.id} className="p-6 border-2 border-red-600 bg-red-50 flex justify-between items-center group">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center p-2">
                       <Package className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <p className="font-bold text-sm uppercase">{product.name}</p>
                      <p className="text-[10px] text-red-600 font-bold uppercase">Critical Stock: {product.stock} Units</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-red-600 transition-transform group-hover:translate-x-1" />
               </div>
             ))}
             {lowStockCount === 0 && (
               <div className="p-12 border-2 border-gray-100 border-dashed text-center">
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Inventory is healthy. No stock alerts.</p>
               </div>
             )}
          </div>
        </section>
      </div>
    </div>
  );
}
