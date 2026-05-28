export type Product = {
  id: string
  name: string
  category: string
  price: number
  unit: string
  badge?: string
  description: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Lechuga romana',
    category: 'Hojas verdes',
    price: 1.95,
    unit: 'por pieza',
    badge: 'Orgánico',
    description: 'Crujiente, fresca y perfecta para ensaladas verdes.',
  },
  {
    id: '2',
    name: 'Tomate cherry',
    category: 'Frutos',
    price: 3.2,
    unit: '250 g',
    badge: 'Dulce',
    description: 'Pequeños tomates con sabor intenso y color vivo.',
  },
  {
    id: '3',
    name: 'Zanahoria baby',
    category: 'Raíces',
    price: 2.1,
    unit: '300 g',
    description: 'Tiernas y dulces, ideales para snacks saludables.',
  },
  {
    id: '4',
    name: 'Pepino ruso',
    category: 'Frutos',
    price: 1.6,
    unit: 'por pieza',
    description: 'Fresco y crujiente, excelente para ensaladas y dips.',
  },
  {
    id: '5',
    name: 'Espinaca fresca',
    category: 'Hojas verdes',
    price: 2.5,
    unit: '200 g',
    badge: 'Rica en hierro',
    description: 'Hojas tiernas perfectas para smoothies y salteados.',
  },
  {
    id: '6',
    name: 'Calabacín',
    category: 'Frutos',
    price: 2.75,
    unit: 'por pieza',
    description: 'Versátil y ligero, ideal al horno o a la plancha.',
  },
]
