import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Urban Pioneer Heavyweight Hoodie',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Hoodies',
    description: 'Heavyweight organic cotton pullover styled for premium streetwear perfection. Crafted with double-lined 420GSM French Terry cotton, deep crossover hood, and clean hidden side-seam pockets. Hand-cut and sewn in our Kathmandu facility.',
    rating: 4.8,
    reviewsCount: 198,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Midnight Charcoal', class: 'bg-zinc-900' },
      { name: 'Heather Moss', class: 'bg-slate-600' },
      { name: 'Oatmeal', class: 'bg-stone-300' }
    ],
    isPopular: true
  },
  {
    id: 2,
    name: 'AeroMinimal Slub Premium Tee',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527719327859-c6ce80253573?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-d1e5a3b44273?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493987921565-48cc131d7522?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'T-Shirts',
    description: 'Bespoke custom-combed slub organic knit t-shirt engineered by AeroMinimal. Tight-knit neck ribbing that actively resists stretching, flat-lock seams, and premium sweat-wicking breathability tailored for warm Pokhara breeze.',
    rating: 4.7,
    reviewsCount: 145,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Pure White', class: 'bg-white border border-zinc-300' },
      { name: 'Dusky Ash', class: 'bg-zinc-700' },
      { name: 'Cobalt Ocean', class: 'bg-indigo-900' }
    ],
    isNew: true
  },
  {
    id: 3,
    name: 'Tactical Cargo Street Jogger',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629905607-53e82b55f97b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Pants',
    description: 'Engineered high-mobility tactical streetwear pants. Generous accordion side pockets with custom weatherized snaps, high-strength bar-tack sewing at crucial tension joints, and premium toggle hems to shift fits.',
    rating: 4.6,
    reviewsCount: 112,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive Drab', class: 'bg-emerald-950' },
      { name: 'Carbon Tech Black', class: 'bg-zinc-900' }
    ]
  },
  {
    id: 4,
    name: 'Dunk Retro High-Top Sneaker',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Shoes',
    description: 'The definitive retro icon. Premium top-grain authentic leather overlays, double-stitch reinforcement, vulcanized basketball outer soles, and high-density impact absorption air tunnels.',
    rating: 4.9,
    reviewsCount: 342,
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    colors: [
      { name: 'Retro Crimson', class: 'bg-red-600' },
      { name: 'Obsidian Noir', class: 'bg-neutral-900' },
      { name: 'Sail Cream', class: 'bg-amber-100' }
    ],
    isPopular: true
  },
  {
    id: 5,
    name: 'Kinetic Air Urban Runner',
    price: 7499,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Shoes',
    description: 'Performance-engineered kinetic runner. High-tensile woven micro-filament upper material, ultraresponsive dual-layer midsole foam, integrated slip-on knit cuff, and high-abrasion tracking grips.',
    rating: 4.8,
    reviewsCount: 175,
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    colors: [
      { name: 'Hyper Teal Pink', class: 'bg-rose-400' },
      { name: 'Aurora Volt', class: 'bg-lime-400' },
      { name: 'Core Onyx', class: 'bg-zinc-800' }
    ],
    isPopular: true
  },
  {
    id: 6,
    name: 'Rigid Raw Denim Jacket',
    price: 3899,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Jackets',
    description: 'A genuine heritage jacket forged from heavy 14.5oz rigid selvedge denim. Constructed to mould specifically to yours, generating individual wear signatures. Highlights customized gold bronze mental hardware.',
    rating: 4.9,
    reviewsCount: 162,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Indigo Selvedge', class: 'bg-blue-950' },
      { name: 'Soot Grey Wash', class: 'bg-stone-700' }
    ]
  },
  {
    id: 7,
    name: 'Cozy Sherpa Peak Jacket',
    price: 4299,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Jackets',
    description: 'Thick, high-loft double-sided Sherpa fleece with warm windblock inner tech laminate. Includes deep dual vertical zipper zip storage, a durable Taslan nylon reinforced micro-collar, and bound wear hems.',
    rating: 4.8,
    reviewsCount: 89,
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal Shearling', class: 'bg-amber-50' },
      { name: 'Pine Needle', class: 'bg-emerald-900' }
    ],
    isNew: true
  },
  {
    id: 8,
    name: 'Yeti-Tech heavy Oversized Tee',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527719327859-c6ce80253573?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-d1e5a3b44273?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493987921565-48cc131d7522?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'T-Shirts',
    description: 'Released from Yeti-Tech Streetwear Labs. This heavy drop-shoulder boxy fitting knit tee is cut from premium 280GSM organic compact fibers, colored in unique earth-pigment dyes.',
    rating: 4.8,
    reviewsCount: 112,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Mineral Sage', class: 'bg-emerald-700' },
      { name: 'Cacao Clay', class: 'bg-amber-900' },
      { name: 'Desert Mustard', class: 'bg-yellow-600' }
    ]
  },
  {
    id: 9,
    name: 'Gorkha Distressed Acid Tee',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1503341504253-d1e5a3b44273?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1503341504253-d1e5a3b44273?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527719327859-c6ce80253573?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493987921565-48cc131d7522?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'T-Shirts',
    description: 'Bespoke vintage collection masterpiece. Heavily distressed vintage stone-wash constructed with supreme thick single-stitch cotton jersey. Finished with a high-density back mountain lookbook graphic.',
    rating: 4.9,
    reviewsCount: 224,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Acid Washed Charcoal', class: 'bg-zinc-800' },
      { name: 'Sunbleached Khaki', class: 'bg-amber-100 border border-zinc-300' }
    ],
    isPopular: true
  },
  {
    id: 10,
    name: 'Vapor Trail Vibram Boot',
    price: 9499,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Shoes',
    description: 'Surgical high outdoor specifications. Waterproof-sealed hand-treated Nabuck leather trail boot. Equipped with Italian-sourced Vibram mega-grip high-resistance rubber chassis.',
    rating: 4.8,
    reviewsCount: 74,
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Ochre Sand', class: 'bg-amber-600' },
      { name: 'Basalt Charcoal', class: 'bg-zinc-700' }
    ]
  },
  {
    id: 11,
    name: 'Vintage Cream Skate High-Top',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Shoes',
    description: 'Double-layered organic heavy cotton canvas high-tops. Hard vulcanized white rubber toe bump caps, nickel metal eyelets, custom memory-foam orthopedic heels, and deep waffle tread soles.',
    rating: 4.7,
    reviewsCount: 118,
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Oatmeal Milk', class: 'bg-amber-50 border border-zinc-200' },
      { name: 'Slate Dust', class: 'bg-zinc-500' }
    ]
  },
  {
    id: 12,
    name: 'Metropolitan Pleated Jogger',
    price: 3199,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629905607-53e82b55f97b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop'
    ],
    category: 'Pants',
    description: 'Designed for a fluid city look. Mid-weight stretch twill cotton pleated carefully alongside standard hidden side zipper pockets, creating an elevated minimalist drape.',
    rating: 4.6,
    reviewsCount: 56,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Tan Beige', class: 'bg-amber-100' },
      { name: 'Deep Midnight', class: 'bg-indigo-950' }
    ]
  }
];
