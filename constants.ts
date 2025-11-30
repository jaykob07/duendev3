import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Reloj Cronos Dorado',
    reference: 'RL-001',
    price: 450000,
    imageUrl: 'https://picsum.photos/id/175/800/800',
    features: 'Acero inoxidable, baño en oro 24k, resistente al agua 50m.',
    category: 'Relojes'
  },
  {
    id: '2',
    name: 'Collar Esmeralda Eterna',
    reference: 'CL-002',
    price: 320000,
    imageUrl: 'https://picsum.photos/id/1062/800/800',
    features: 'Plata esterlina, incrustación de esmeralda sintética, cadena ajustable.',
    category: 'Joyería'
  },
  {
    id: '3',
    name: 'Smartwatch Elite Verde',
    reference: 'SW-003',
    price: 280000,
    imageUrl: 'https://picsum.photos/id/367/800/800',
    features: 'Monitor cardíaco, GPS integrado, correa de silicona premium.',
    category: 'Tecnología'
  },
  {
    id: '4',
    name: 'Anillo Sello Real',
    reference: 'AN-004',
    price: 150000,
    imageUrl: 'https://picsum.photos/id/1072/800/800',
    features: 'Diseño vintage, aleación de titanio, grabado personalizado.',
    category: 'Joyería'
  },
  {
    id: '5',
    name: 'Gafas de Sol Aviator Gold',
    reference: 'GF-005',
    price: 180000,
    imageUrl: 'https://picsum.photos/id/250/800/800',
    features: 'Lentes polarizados, marco dorado ligero, protección UV400.',
    category: 'Accesorios'
  },
  {
    id: '6',
    name: 'Billetera Cuero Élfico',
    reference: 'BL-006',
    price: 95000,
    imageUrl: 'https://picsum.photos/id/1083/800/800',
    features: 'Cuero genuino verde, bloqueo RFID, múltiples compartimentos.',
    category: 'Marroquinería'
  }
];

export const MOCK_ADMIN_CREDS = {
  username: 'admin',
  password: 'admin'
};