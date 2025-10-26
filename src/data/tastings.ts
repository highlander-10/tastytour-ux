export interface Tasting {
  id: number;
  name: string;
  category: 'margarita' | 'salsa' | 'brewery' | 'mocktail';
  description: string;
  rating: number;
}

export const tastings: Tasting[] = [
  {
    id: 1,
    name: 'Classic Margarita',
    category: 'margarita',
    description: 'A refreshing cocktail with tequila, lime juice, and triple sec.',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Spicy Mango Margarita',
    category: 'margarita',
    description: 'A sweet and spicy twist on the classic, with fresh mango and a hint of chili.',
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Roasted Tomato Salsa',
    category: 'salsa',
    description: 'A smoky and flavorful salsa made with roasted tomatoes, onions, and jalapeños.',
    rating: 4.2,
  },
  {
    id: 4,
    name: 'IPA',
    category: 'brewery',
    description: 'A hoppy and bitter India Pale Ale with citrus and pine notes.',
    rating: 4.6,
  },
  {
    id: 5,
    name: 'Virgin Mojito',
    category: 'mocktail',
    description: 'A refreshing non-alcoholic drink with mint, lime, and soda water.',
    rating: 4.0,
  },
];
