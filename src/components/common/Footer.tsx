'use client';

import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold tracking-tighter">BAZAR-X</h3>
            <p className="text-sm text-gray-500">
              The next generation of e-commerce for Bangladesh. 
              Modern, fast, and secure.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/products?category=Fashion" className="hover:text-brand-orange">Fashion</Link></li>
              <li><Link href="/products?category=Electronics" className="hover:text-brand-orange">Electronics</Link></li>
              <li><Link href="/products?category=Digital" className="hover:text-brand-orange">Digital</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-brand-orange">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-brand-orange">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-brand-orange">Return Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4">Admin</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/admin" className="hover:text-brand-orange">Dashboard Login</Link></li>
              <li><button onClick={() => localStorage.clear()} className="hover:text-red-600 text-left">Clear Demo Data</button></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Bazar-X MVP. Built for demonstration purposes.</p>
          <div className="flex space-x-6">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
