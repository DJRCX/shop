'use client';

import { useOrderStore, useAuthStore } from '@/lib/store';
import { ShoppingCart, CheckCircle, Package, Truck, XCircle, Search, Eye, MoreVertical } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-brand-green/10 text-brand-green',
  cancelled: 'bg-red-100 text-red-800',
};

export default function OrderManager() {
  const { isAdmin } = useAuthStore();
  const { orders, updateOrderStatus } = useOrderStore();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isAdmin) return <div className="p-20 text-center font-bold">Unauthorized Access</div>;

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customerInfo.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 md:p-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-orange mb-2">
            <Link href="/admin" className="hover:underline">Dashboard</Link>
            <span>/</span>
            <span className="text-gray-400">Orders</span>
          </div>
          <h1 className="text-5xl font-display font-bold tracking-tighter uppercase">Orders</h1>
        </div>
        
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Orders or Customers..."
              className="w-full border-2 border-brand-black p-3 pl-12 text-xs font-bold uppercase tracking-widest outline-none focus:bg-gray-50"
            />
          </div>
        </div>
      </div>

      <div className="border-4 border-brand-black bg-white overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[1000px]">
          <thead className="bg-brand-black text-white text-[10px] font-bold uppercase tracking-widest">
            <tr>
              <th className="p-6">Order ID</th>
              <th className="p-6">Customer</th>
              <th className="p-6">Method</th>
              <th className="p-6">Amount</th>
              <th className="p-6">Status</th>
              <th className="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-100">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                <td className="p-6">
                  <span className="font-mono text-xs font-bold text-brand-orange">{order.id}</span>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">
                    {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </td>
                <td className="p-6">
                  <div className="space-y-1">
                    <p className="font-bold text-sm uppercase">{order.customerInfo.fullName}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{order.customerInfo.city}</p>
                  </div>
                </td>
                <td className="p-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-[8px] font-bold uppercase">
                      {order.paymentInfo.method.substring(0, 2)}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{order.paymentInfo.method}</span>
                  </div>
                </td>
                <td className="p-6">
                  <p className="font-bold text-sm">৳{order.total.toLocaleString()}</p>
                  <p className={`text-[9px] font-bold uppercase ${order.paymentInfo.status === 'completed' ? 'text-brand-green' : 'text-yellow-600'}`}>
                    {order.paymentInfo.status}
                  </p>
                </td>
                <td className="p-6">
                  <div className="relative group/status">
                    <button className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full flex items-center space-x-2 ${STATUS_COLORS[order.status]}`}>
                      <span>{order.status}</span>
                      <MoreVertical className="w-3 h-3" />
                    </button>
                    {/* Status Toggle Dropdown */}
                    <div className="absolute top-full left-0 mt-2 bg-white border-2 border-brand-black shadow-xl opacity-0 invisible group-hover/status:opacity-100 group-hover/status:visible transition-all z-30 w-48 py-2">
                       {Object.keys(STATUS_COLORS).map((status) => (
                         <button
                           key={status}
                           onClick={() => updateOrderStatus(order.id, status as any)}
                           className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase hover:bg-gray-100 disabled:opacity-50"
                           disabled={order.status === status}
                         >
                           {status}
                         </button>
                       ))}
                    </div>
                  </div>
                </td>
                <td className="p-6 text-right">
                  <Link 
                    href={`/order-success?id=${order.id}`}
                    className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-brand-black hover:text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Invoice</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredOrders.length === 0 && (
          <div className="p-20 text-center space-y-4">
            <ShoppingCart className="w-16 h-16 text-gray-100 mx-auto" />
            <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">No Orders Recorded Yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
