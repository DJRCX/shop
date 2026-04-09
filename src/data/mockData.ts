import { Product } from '@/lib/types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Silk Panjabi - Emerald Green',
    slug: 'premium-silk-panjabi-emerald-green',
    description: 'A luxurious silk panjabi with intricate embroidery on the collar and cuffs. Perfect for special occasions and Eids.',
    shortDescription: 'Elegant silk panjabi for special occasions.',
    price: 4500,
    category: 'Fashion',
    images: ['https://placehold.co/600x800/2E7D32/FFFFFF?text=Silk+Panjabi'],
    stock: 50,
    isFeatured: true,
    variants: [
      { id: 'v1', name: 'Size', options: ['S', 'M', 'L', 'XL'] }
    ],
    specifications: {
      Material: '100% Pure Silk',
      Origin: 'Made in Bangladesh',
      Care: 'Dry Clean Only'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'p2',
    name: 'Jamdani Saree - Crimson Gold',
    slug: 'jamdani-saree-crimson-gold',
    description: 'Authentic hand-woven Jamdani saree with gold-threaded floral motifs. A masterpiece of Bangladeshi heritage.',
    shortDescription: 'Authentic hand-woven Jamdani saree.',
    price: 12500,
    category: 'Fashion',
    images: ['https://placehold.co/600x800/B71C1C/FFFFFF?text=Jamdani+Saree'],
    stock: 10,
    isFeatured: true,
    specifications: {
      Material: 'Cotton & Silk Blend',
      Weave: 'Hand-woven',
      Length: '6.5 Yards'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'p3',
    name: 'X-Bass Bluetooth Earbuds',
    slug: 'x-bass-bluetooth-earbuds',
    description: 'High-performance wireless earbuds with deep bass and noise cancellation. Up to 20 hours of battery life.',
    shortDescription: 'Wireless earbuds with deep bass.',
    price: 2200,
    salePrice: 1800,
    category: 'Electronics',
    images: ['https://placehold.co/600x600/212121/FFFFFF?text=Earbuds'],
    stock: 100,
    isFeatured: true,
    specifications: {
      Bluetooth: '5.3',
      Battery: '20 Hours',
      Waterproof: 'IPX5'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'p4',
    name: 'Smartphone Pro Max 256GB',
    slug: 'smartphone-pro-max-256gb',
    description: 'Latest flagship smartphone with a stunning OLED display and advanced triple camera system.',
    shortDescription: 'Flagship smartphone with OLED display.',
    price: 95000,
    category: 'Electronics',
    images: ['https://placehold.co/600x600/37474F/FFFFFF?text=Smartphone'],
    stock: 15,
    variants: [
      { id: 'v2', name: 'Color', options: ['Graphite', 'Silver', 'Gold'] }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'p5',
    name: 'Standard Streaming Gift Card',
    slug: 'streaming-gift-card',
    description: 'One-month subscription gift card for your favorite global streaming services. instant digital delivery.',
    shortDescription: 'One-month streaming subscription.',
    price: 1200,
    category: 'Digital',
    images: ['https://placehold.co/600x400/D32F2F/FFFFFF?text=Gift+Card'],
    stock: 500,
    createdAt: new Date().toISOString()
  }
];
