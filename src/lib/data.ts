import { Product, Category, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  if (!img) {
    // Fallback for safety, though this shouldn't happen if IDs are correct
    return { url: 'https://picsum.photos/seed/error/800/1000', alt: 'Placeholder', hint: 'placeholder image' };
  }
  return { url: img.imageUrl, alt: img.description, hint: img.imageHint };
};

export const categories: Category[] = [
  { id: '1', name: 'T-Shirts', slug: 't-shirts' },
  { id: '2', name: 'Dresses', slug: 'dresses' },
  { id: '3', name: 'Pants', slug: 'pants' },
  { id: '4', name: 'Jackets', slug: 'jackets' },
  { id: '5', name: 'Shoes', slug: 'shoes' },
  { id: '6', name: 'Accessories', slug: 'accessories' },
  { id: '7', name: 'Outerwear', slug: 'outerwear' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Cotton Tee',
    slug: 'organic-cotton-tee',
    description: 'A soft, breathable t-shirt made from 100% organic cotton. Perfect for everyday wear.',
    price: 45.0,
    images: [{ id: '1', ...findImage('product-tshirt-1') }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Sage'],
    category: 'T-Shirts',
  },
  {
    id: '2',
    name: 'Linen Summer Dress',
    slug: 'linen-summer-dress',
    description: 'Stay cool and stylish in this elegant linen dress. Features a relaxed fit and midi length.',
    price: 120.0,
    images: [{ id: '2', ...findImage('product-dress-1') }],
    sizes: ['S', 'M', 'L'],
    colors: ['Beige', 'White'],
    category: 'Dresses',
  },
  {
    id: '3',
    name: 'Classic Tailored Trousers',
    slug: 'classic-tailored-trousers',
    description: 'Sophisticated trousers that are perfect for the office or a night out. Made from a high-quality wool blend.',
    price: 150.0,
    images: [{ id: '3', ...findImage('product-pants-1') }],
    sizes: ['34', '36', '38', '40', '42'],
    colors: ['Black', 'Navy'],
    category: 'Pants',
  },
  {
    id: '4',
    name: 'Modern Denim Jacket',
    slug: 'modern-denim-jacket',
    description: 'A timeless denim jacket with a contemporary twist. The perfect layering piece for any season.',
    price: 135.0,
    images: [{ id: '4', ...findImage('product-jacket-1') }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Light Wash', 'Dark Wash'],
    category: 'Jackets',
  },
  {
    id: '5',
    name: 'Minimalist Leather Sneakers',
    slug: 'minimalist-leather-sneakers',
    description: 'Handcrafted from Italian leather, these sneakers offer both comfort and style.',
    price: 250.0,
    images: [{ id: '5', ...findImage('product-shoes-1') }],
    sizes: ['37', '38', '39', '40', '41', '42'],
    colors: ['White', 'Black'],
    category: 'Shoes',
  },
  {
    id: '6',
    name: 'Leather Tote Bag',
    slug: 'leather-tote-bag',
    description: 'A spacious and durable tote bag, perfect for carrying all your essentials. Made from full-grain leather.',
    price: 320.0,
    images: [{ id: '6', ...findImage('product-bag-1') }],
    sizes: ['One Size'],
    colors: ['Brown', 'Black'],
    category: 'Accessories',
  },
    {
    id: '7',
    name: 'Cashmere Crewneck Sweater',
    slug: 'cashmere-crewneck-sweater',
    description: 'Indulge in the luxurious softness of our 100% cashmere sweater. A classic wardrobe staple.',
    price: 280.0,
    images: [{ id: '7', ...findImage('product-sweater-1') }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sage Green', 'Heather Grey', 'Charcoal'],
    category: 'Outerwear',
  },
  {
    id: '8',
    name: 'Floral Midi Skirt',
    slug: 'floral-midi-skirt',
    description: 'A lightweight and flowing midi skirt with a delicate floral pattern. Features an elastic waistband for comfort.',
    price: 95.0,
    images: [{ id: '8', ...findImage('product-skirt-1') }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Multi'],
    category: 'Dresses', // Assuming Skirts fall under Dresses for simplicity
  },
  {
    id: '9',
    name: 'Silk Button-Up Blouse',
    slug: 'silk-button-up-blouse',
    description: 'An elegant blouse made from pure silk, featuring mother-of-pearl buttons. Drapes beautifully.',
    price: 180.0,
    images: [{ id: '9', ...findImage('product-blouse-1') }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Champagne'],
    category: 'T-Shirts', // Assuming Blouses fall under T-Shirts
  },
  {
    id: '10',
    name: 'Straight-Leg Jeans',
    slug: 'straight-leg-jeans',
    description: 'The perfect pair of vintage-inspired straight-leg jeans. Made with non-stretch denim for an authentic feel.',
    price: 160.0,
    images: [{ id: '10', ...findImage('product-jeans-1') }],
    sizes: ['25', '26', '27', '28', '29', '30', '31'],
    colors: ['Light Wash'],
    category: 'Pants',
  },
  {
    id: '11',
    name: 'Classic Wool Coat',
    slug: 'classic-wool-coat',
    description: 'A timeless single-breasted coat crafted from a warm wool blend. Your go-to for colder months.',
    price: 450.0,
    images: [{ id: '11', ...findImage('product-coat-1') }],
    sizes: ['S', 'M', 'L'],
    colors: ['Camel', 'Black'],
    category: 'Outerwear',
  },
  {
    id: '12',
    name: 'Slingback Heels',
    slug: 'slingback-heels',
    description: 'Elegant and comfortable slingback heels with a modern block heel. Perfect for any occasion.',
    price: 195.0,
    images: [{ id: '12', ...findImage('product-heels-1') }],
    sizes: ['37', '38', '39', '40'],
    colors: ['Black', 'Nude'],
    category: 'Shoes',
  },
];

export const orders: Order[] = [
  { id: 'ORD-001', customerName: 'Alice Johnson', total: 165.0, status: 'Delivered', date: '2023-10-15', items: 2 },
  { id: 'ORD-002', customerName: 'Bob Williams', total: 250.0, status: 'Shipped', date: '2023-10-20', items: 1 },
  { id: 'ORD-003', customerName: 'Charlie Brown', total: 45.0, status: 'Pending', date: '2023-10-22', items: 1 },
  { id: 'ORD-004', customerName: 'Diana Prince', total: 485.0, status: 'Shipped', date: '2023-10-21', items: 3 },
  { id: 'ORD-005', customerName: 'Ethan Hunt', total: 135.0, status: 'Canceled', date: '2023-10-18', items: 1 },
  { id: 'ORD-006', customerName: 'Fiona Glenanne', total: 320.0, status: 'Delivered', date: '2023-10-12', items: 1 },
  { id: 'ORD-007', customerName: 'George Costanza', total: 90.0, status: 'Pending', date: '2023-10-23', items: 2 },
];
