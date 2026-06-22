import type {ImageSourcePropType} from 'react-native';

import {menuImages} from './menuAssets';

export type MenuCategoryId =
  | 'breakfast'
  | 'starters'
  | 'main-courses'
  | 'desserts'
  | 'beverages';

export type MenuItem = {
  id: string;
  categoryId: MenuCategoryId;
  title: string;
  description: string;
  ingredients: string;
  price: number;
  image: ImageSourcePropType;
};

export type MenuCategory = {
  id: MenuCategoryId;
  title: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'breakfast',
    title: 'Breakfast',
    items: [
      {
        id: 'classic-omelet',
        categoryId: 'breakfast',
        title: 'Classic Omelet',
        description: 'Fluffy omelet served with fresh herbs and toast.',
        ingredients: 'Eggs, herbs, butter, toast.',
        price: 11.99,
        image: menuImages.classicOmelet,
      },
      {
        id: 'avocado-toast',
        categoryId: 'breakfast',
        title: 'Avocado Toast',
        description:
          'Toasted artisan bread topped with avocado and microgreens.',
        ingredients: 'Bread, avocado, microgreens, olive oil.',
        price: 12.99,
        image: menuImages.avocadoToast,
      },
      {
        id: 'pancake-stack',
        categoryId: 'breakfast',
        title: 'Pancake Stack',
        description: 'Warm pancakes served with maple syrup and berries.',
        ingredients: 'Flour, eggs, milk, berries, maple syrup.',
        price: 10.99,
        image: menuImages.pancakeStack,
      },
      {
        id: 'continental-breakfast',
        categoryId: 'breakfast',
        title: 'Continental Breakfast',
        description: 'Traditional breakfast with pastries, fruit, and coffee.',
        ingredients: 'Pastries, seasonal fruit, coffee.',
        price: 13.99,
        image: menuImages.continentalBreakfast,
      },
    ],
  },
  {
    id: 'starters',
    title: 'Lunch',
    items: [
      {
        id: 'caesar-salad',
        categoryId: 'starters',
        title: 'Caesar Salad',
        description: 'Crisp romaine lettuce with parmesan and Caesar dressing.',
        ingredients: 'Lettuce, parmesan, croutons, Caesar dressing.',
        price: 9.99,
        image: menuImages.caesarSalad,
      },
      {
        id: 'bruschetta-plate',
        categoryId: 'starters',
        title: 'Bruschetta Plate',
        description: 'Toasted bread topped with fresh tomato mixture.',
        ingredients: 'Bread, tomatoes, basil, olive oil.',
        price: 8.99,
        image: menuImages.bruschettaPlate,
      },
      {
        id: 'shrimp-cocktail',
        categoryId: 'starters',
        title: 'Shrimp Cocktail',
        description: 'Chilled shrimp served with signature cocktail sauce.',
        ingredients: 'Shrimp, cocktail sauce, lemon.',
        price: 14.99,
        image: menuImages.shrimpCocktail,
      },
      {
        id: 'soup-of-the-day',
        categoryId: 'starters',
        title: 'Soup Of The Day',
        description: "Chef's daily soup prepared with seasonal ingredients.",
        ingredients: 'Seasonal vegetables, herbs, broth.',
        price: 7.99,
        image: menuImages.soupOfTheDay,
      },
    ],
  },
  {
    id: 'main-courses',
    title: 'Dinner',
    items: [
      {
        id: 'grilled-salmon',
        categoryId: 'main-courses',
        title: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon with seasonal vegetables.',
        ingredients: 'Salmon, vegetables, herbs, lemon.',
        price: 24.99,
        image: menuImages.grilledSalmon,
      },
      {
        id: 'ribeye-steak',
        categoryId: 'main-courses',
        title: 'Ribeye Steak',
        description: 'Premium grilled ribeye steak cooked to perfection.',
        ingredients: 'Beef ribeye, herbs, butter.',
        price: 32.99,
        image: menuImages.ribeyeSteak,
      },
      {
        id: 'chicken-parmesan',
        categoryId: 'main-courses',
        title: 'Chicken Parmesan',
        description: 'Breaded chicken breast with tomato sauce and cheese.',
        ingredients: 'Chicken, parmesan, tomato sauce, mozzarella.',
        price: 21.99,
        image: menuImages.chickenParmesan,
      },
      {
        id: 'vegetable-risotto',
        categoryId: 'main-courses',
        title: 'Vegetable Risotto',
        description: 'Creamy risotto with fresh seasonal vegetables.',
        ingredients: 'Arborio rice, vegetables, parmesan.',
        price: 18.99,
        image: menuImages.vegetableRisotto,
      },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    items: [
      {
        id: 'fresh-orange-juice',
        categoryId: 'beverages',
        title: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice served chilled.',
        ingredients: 'Oranges.',
        price: 4.99,
        image: menuImages.freshOrangeJuice,
      },
      {
        id: 'sparkling-water',
        categoryId: 'beverages',
        title: 'Sparkling Water',
        description: 'Premium sparkling mineral water.',
        ingredients: 'Mineral water.',
        price: 3.99,
        image: menuImages.sparklingWater,
      },
      {
        id: 'iced-coffee',
        categoryId: 'beverages',
        title: 'Iced Coffee',
        description: 'Chilled coffee served over ice.',
        ingredients: 'Coffee, ice, milk.',
        price: 5.99,
        image: menuImages.icedCoffee,
      },
      {
        id: 'house-cocktail',
        categoryId: 'beverages',
        title: 'House Cocktail',
        description: 'Signature resort cocktail crafted by our bartenders.',
        ingredients: 'Premium spirits, fruit juices, garnish.',
        price: 12.99,
        image: menuImages.houseCocktail,
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    items: [
      {
        id: 'chocolate-cake',
        categoryId: 'desserts',
        title: 'Chocolate Cake',
        description: 'Rich chocolate cake with smooth chocolate ganache.',
        ingredients: 'Chocolate, flour, eggs, cream.',
        price: 8.99,
        image: menuImages.chocolateCake,
      },
      {
        id: 'cheesecake-slice',
        categoryId: 'desserts',
        title: 'Cheesecake Slice',
        description: 'Classic cheesecake with a buttery biscuit base.',
        ingredients: 'Cream cheese, biscuits, vanilla.',
        price: 8.49,
        image: menuImages.cheesecakeSlice,
      },
      {
        id: 'fruit-platter',
        categoryId: 'desserts',
        title: 'Fruit Platter',
        description: 'Assorted fresh seasonal fruits beautifully arranged.',
        ingredients: 'Seasonal fruits.',
        price: 9.99,
        image: menuImages.fruitPlatter,
      },
      {
        id: 'ice-cream-selection',
        categoryId: 'desserts',
        title: 'Ice Cream Selection',
        description: 'Selection of premium ice cream flavors.',
        ingredients: 'Milk, cream, natural flavorings.',
        price: 7.99,
        image: menuImages.iceCreamSelection,
      },
    ],
  },
];

export const OPENING_HOURS_TEXT =
  'Breakfast 7:00–10:30 AM Lunch 12:00–3:00 PM Dinner 6:30–10:30 PM';

export function getMenuCategoryById(id: MenuCategoryId) {
  return MENU_CATEGORIES.find(category => category.id === id);
}

export function getMenuItemById(id: string) {
  for (const category of MENU_CATEGORIES) {
    const item = category.items.find(entry => entry.id === id);
    if (item) {
      return item;
    }
  }
  return undefined;
}

export function formatMenuPrice(price: number) {
  return `$${price.toFixed(2)}`;
}
