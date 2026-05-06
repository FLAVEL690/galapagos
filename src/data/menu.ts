export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'pizza' | 'grillades';
  badges?: string[];
};

export const menuItems: MenuItem[] = [
  {
    id: 'p1',
    name: 'La Reine',
    description: 'Sauce tomate artisanale, mozzarella fondante, jambon blanc, champignons frais de Paris.',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800',
    category: 'pizza',
    badges: ['Populaire']
  },
  {
    id: 'p2',
    name: 'Galapagos Spéciale',
    description: 'Cuite au feu de bois avec pepperoni épicé, poivrons rôtis, olives noires et un filet d\'huile pimentée.',
    price: 6000,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
    category: 'pizza',
    badges: ['Signature', 'Épicé']
  },
  {
    id: 'p3',
    name: 'Margherita Authentique',
    description: 'Sauce tomate San Marzano, mozzarella di bufala fraîche, basilic frais, huile d\'olive extra vierge.',
    price: 4000,
    image: 'https://i.pinimg.com/1200x/87/d3/dc/87d3dc0225d21869daf72e1f9a198ba4.jpg',
    category: 'pizza',
    badges: ['Végétarien']
  },
  {
    id: 'p4',
    name: 'Carnivore',
    description: 'Généreusement garnie de bœuf haché, poulet fumé, pepperoni et sauce barbecue maison.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    category: 'pizza'
  },
  {
    id: 'p5',
    name: '4 Fromages au Four',
    description: 'Un merveilleux mélange de mozzarella, gorgonzola, chèvre et parmesan fondu à la perfection.',
    price: 5500,
    image: 'https://i.pinimg.com/1200x/c2/06/be/c206be84da5ec63e503c334382d06897.jpg',
    category: 'pizza',
    badges: ['Végétarien']
  },
  {
    id: 'g1',
    name: 'Poulet Braisé Entier',
    description: 'Poulet braisé au feu de bois, mariné aux épices locales, servi avec frites de plantain ou manioc.',
    price: 7000,
    image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=800',
    category: 'grillades',
    badges: ['Populaire']
  },
  {
    id: 'g2',
    name: 'Travers de Porc (Ribs)',
    description: 'Travers de porc caramélisés et fondants, marinés dans notre sauce barbecue secrète.',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1544025162-811cce2ea574?auto=format&fit=crop&q=80&w=800',
    category: 'grillades',
    badges: ['Signature']
  },
  {
    id: 'g3',
    name: 'Poisson Bar Braisé',
    description: 'Poisson bar frais, grillé au charbon de bois, accompagné d\'une sauce piquante et de légumes croquants.',
    price: 9000,
    image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&q=80&w=800',
    category: 'grillades'
  },
  {
    id: 'g4',
    name: 'Brochettes de Bœuf (Soya)',
    description: 'Tendre bœuf mariné aux épices, grillé à la perfection. Servi par portion de 5.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    category: 'grillades',
    badges: ['Idéal à partager']
  }
];
