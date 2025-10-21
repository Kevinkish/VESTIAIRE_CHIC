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
  { id: '2', name: 'Robes', slug: 'robes' },
  { id: '3', name: 'Pantalons', slug: 'pantalons' },
  { id: '4', name: 'Vestes', slug: 'vestes' },
  { id: '5', name: 'Chaussures', slug: 'chaussures' },
  { id: '6', name: 'Accessoires', slug: 'accessoires' },
  { id: '7', name: 'Vêtements d\'extérieur', slug: 'vetements-dexterieur' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'T-shirt en coton bio',
    slug: 't-shirt-en-coton-bio',
    description: 'Un t-shirt doux et respirant en 100% coton biologique. Parfait pour un usage quotidien.',
    price: 45.0,
    images: [{ id: '1', ...findImage('product-tshirt-1') }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blanc', 'Noir', 'Sauge'],
    category: 'T-Shirts',
  },
  {
    id: '2',
    name: 'Robe d\'été en lin',
    slug: 'robe-dete-en-lin',
    description: 'Restez au frais et élégante dans cette robe en lin. Coupe décontractée et longueur midi.',
    price: 120.0,
    images: [{ id: '2', ...findImage('product-dress-1') }],
    sizes: ['S', 'M', 'L'],
    colors: ['Beige', 'Blanc'],
    category: 'Robes',
  },
  {
    id: '3',
    name: 'Pantalon de tailleur classique',
    slug: 'pantalon-de-tailleur-classique',
    description: 'Un pantalon sophistiqué, parfait pour le bureau ou une soirée. Fabriqué dans un mélange de laine de haute qualité.',
    price: 150.0,
    images: [{ id: '3', ...findImage('product-pants-1') }],
    sizes: ['34', '36', '38', '40', '42'],
    colors: ['Noir', 'Marine'],
    category: 'Pantalons',
  },
  {
    id: '4',
    name: 'Veste en jean moderne',
    slug: 'veste-en-jean-moderne',
    description: 'Une veste en jean intemporelle avec une touche contemporaine. La pièce de superposition parfaite pour toutes les saisons.',
    price: 135.0,
    images: [{ id: '4', ...findImage('product-jacket-1') }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Délavage clair', 'Délavage foncé'],
    category: 'Vestes',
  },
  {
    id: '5',
    name: 'Baskets minimalistes en cuir',
    slug: 'baskets-minimalistes-en-cuir',
    description: 'Fabriquées à la main en cuir italien, ces baskets offrent à la fois confort et style.',
    price: 250.0,
    images: [{ id: '5', ...findImage('product-shoes-1') }],
    sizes: ['37', '38', '39', '40', '41', '42'],
    colors: ['Blanc', 'Noir'],
    category: 'Chaussures',
  },
  {
    id: '6',
    name: 'Sac cabas en cuir',
    slug: 'sac-cabas-en-cuir',
    description: 'Un sac cabas spacieux et durable, parfait pour transporter tous vos essentiels. Fabriqué en cuir pleine fleur.',
    price: 320.0,
    images: [{ id: '6', ...findImage('product-bag-1') }],
    sizes: ['Taille unique'],
    colors: ['Marron', 'Noir'],
    category: 'Accessoires',
  },
    {
    id: '7',
    name: 'Pull ras du cou en cachemire',
    slug: 'pull-ras-du-cou-en-cachemire',
    description: 'Laissez-vous séduire par la douceur luxueuse de notre pull 100% cachemire. Un classique indispensable de la garde-robe.',
    price: 280.0,
    images: [{ id: '7', ...findImage('product-sweater-1') }],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Vert sauge', 'Gris chiné', 'Charbon'],
    category: 'Vêtements d\'extérieur',
  },
  {
    id: '8',
    name: 'Jupe midi fleurie',
    slug: 'jupe-midi-fleurie',
    description: 'Une jupe midi légère et fluide avec un délicat motif floral. Taille élastiquée pour plus de confort.',
    price: 95.0,
    images: [{ id: '8', ...findImage('product-skirt-1') }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Multi'],
    category: 'Robes', // En supposant que les jupes entrent dans la catégorie Robes pour simplifier
  },
  {
    id: '9',
    name: 'Chemisier boutonné en soie',
    slug: 'chemisier-boutonne-en-soie',
    description: 'Un chemisier élégant en pure soie, avec des boutons en nacre. Tombe magnifiquement.',
    price: 180.0,
    images: [{ id: '9', ...findImage('product-blouse-1') }],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivoire', 'Champagne'],
    category: 'T-Shirts', // En supposant que les chemisiers entrent dans la catégorie T-shirts
  },
  {
    id: '10',
    name: 'Jean droit',
    slug: 'jean-droit',
    description: 'La paire parfaite de jeans droits d\'inspiration vintage. Fabriqué en denim non extensible pour une sensation authentique.',
    price: 160.0,
    images: [{ id: '10', ...findImage('product-jeans-1') }],
    sizes: ['25', '26', '27', '28', '29', '30', '31'],
    colors: ['Délavage clair'],
    category: 'Pantalons',
  },
  {
    id: '11',
    name: 'Manteau classique en laine',
    slug: 'manteau-classique-en-laine',
    description: 'Un manteau intemporel à simple boutonnage, confectionné dans un chaud mélange de laine. Votre allié pour les mois les plus froids.',
    price: 450.0,
    images: [{ id: '11', ...findImage('product-coat-1') }],
    sizes: ['S', 'M', 'L'],
    colors: ['Camel', 'Noir'],
    category: 'Vêtements d\'extérieur',
  },
  {
    id: '12',
    name: 'Talons slingback',
    slug: 'talons-slingback',
    description: 'Des talons slingback élégants et confortables avec un talon bloc moderne. Parfait pour toutes les occasions.',
    price: 195.0,
    images: [{ id: '12', ...findImage('product-heels-1') }],
    sizes: ['37', '38', '39', '40'],
    colors: ['Noir', 'Nude'],
    category: 'Chaussures',
  },
];

export const orders: Order[] = [
  { id: 'ORD-001', customerName: 'Alice Johnson', total: 165.0, status: 'Livrée', date: '2023-10-15', items: 2 },
  { id: 'ORD-002', customerName: 'Bob Williams', total: 250.0, status: 'Expédiée', date: '2023-10-20', items: 1 },
  { id: 'ORD-003', customerName: 'Charlie Brown', total: 45.0, status: 'En attente', date: '2023-10-22', items: 1 },
  { id: 'ORD-004', customerName: 'Diana Prince', total: 485.0, status: 'Expédiée', date: '2023-10-21', items: 3 },
  { id: 'ORD-005', customerName: 'Ethan Hunt', total: 135.0, status: 'Annulée', date: '2023-10-18', items: 1 },
  { id: 'ORD-006', customerName: 'Fiona Glenanne', total: 320.0, status: 'Livrée', date: '2023-10-12', items: 1 },
  { id: 'ORD-007', customerName: 'George Costanza', total: 90.0, status: 'En attente', date: '2023-10-23', items: 2 },
];
