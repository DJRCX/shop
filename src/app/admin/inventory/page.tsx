'use client';

import { useInventoryStore, useAuthStore } from '@/lib/store';
import { Package, Plus, Search, Trash2, Edit3, Save, X, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function InventoryManager() {
  const { isAdmin } = useAuthStore();
  const { products, updateStock, deleteProduct, updateProduct, addProduct } = useInventoryStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);

  if (!isAdmin) return <div className="p-20 text-center font-bold">Unauthorized Access</div>;

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startEdit = (id: string, currentStock: number) => {
    setEditingId(id);
    setEditStock(currentStock);
  };

  const saveEdit = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      updateProduct({ ...product, stock: editStock });
    }
    setEditingId(null);
  };

  return (
    <div className="p-8 md:p-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-orange mb-2">
            <Link href="/admin" className="hover:underline">Dashboard</Link>
            <span>/</span>
            <span className="text-gray-400">Inventory</span>
          </div>
          <h1 className="text-5xl font-display font-bold tracking-tighter uppercase">Inventory</h1>
        </div>
        
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter products..."
              className="w-full border-2 border-brand-black p-3 pl-12 text-xs font-bold uppercase tracking-widest outline-none focus:bg-gray-50"
            />
          </div>
          <button className="bg-brand-black text-white p-3 hover:bg-brand-orange transition-all">
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="border-4 border-brand-black bg-white overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-brand-black text-white text-[10px] font-bold uppercase tracking-widest">
            <tr>
              <th className="p-6">Product Item</th>
              <th className="p-6">Category</th>
              <th className="p-6">Price</th>
              <th className="p-6 text-center">Stock Level</th>
              <th className="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-100">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                <td className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 flex-shrink-0 relative overflow-hidden">
                       <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full" />
                    </div>
                    <div>
                      <p className="font-bold text-sm uppercase group-hover:text-brand-orange transition-colors">{product.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">{product.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </td>
                <td className="p-6">
                  <p className="font-bold text-sm">৳{product.price.toLocaleString()}</p>
                </td>
                <td className="p-6">
                  <div className="flex flex-col items-center">
                    {editingId === product.id ? (
                      <div className="flex items-center border border-brand-black">
                         <button onClick={() => setEditStock(s => Math.max(0, s - 1))} className="px-2 py-1 hover:bg-gray-100 font-bold">-</button>
                         <input 
                           type="number" 
                           value={editStock}
                           onChange={(e) => setEditStock(parseInt(e.target.value) || 0)}
                           className="w-16 text-center text-sm font-bold outline-none"
                         />
                         <button onClick={() => setEditStock(s => s + 1)} className="px-2 py-1 hover:bg-gray-100 font-bold">+</button>
                      </div>
                    ) : (
                      <span className={`text-sm font-bold ${product.stock < 10 ? 'text-red-600 underline decoration-2' : ''}`}>
                        {product.stock} Units
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-6 text-right">
                  <div className="flex justify-end space-x-4">
                    {editingId === product.id ? (
                      <>
                        <button onClick={() => saveEdit(product.id)} className="text-brand-green hover:scale-110 transition-transform">
                          <Save className="w-5 h-5" />
                        </button>
                        <button onClick={() => setEditingId(null)} className="text-gray-400 hover:scale-110 transition-transform">
                          <X className="w-5 h-5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <Link href={`/products/${product.id}`} className="text-gray-400 hover:text-brand-blue transition-colors">
                          <ExternalLink className="w-5 h-5" />
                        </Link>
                        <button onClick={() => startEdit(product.id, product.stock)} className="text-gray-400 hover:text-brand-black transition-colors">
                          <Edit3 className="w-5 h-5" />
                        </button>
                        <button onClick={() => deleteProduct(product.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProducts.length === 0 && (
          <div className="p-20 text-center space-y-4">
            <Package className="w-16 h-16 text-gray-100 mx-auto" />
            <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">No Products Matching Filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
