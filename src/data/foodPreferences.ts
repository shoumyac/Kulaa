export interface FoodTag {
  id: string;
  name: string;
}

export const cuisines: FoodTag[] = [
  { id: 'IT', name: 'Italian' },
  { id: 'JP', name: 'Japanese' },
  { id: 'MX', name: 'Mexican' },
  { id: 'CN', name: 'Chinese' },
  { id: 'IN', name: 'Indian' },
  { id: 'TH', name: 'Thai' },
  { id: 'FR', name: 'French' },
  { id: 'KR', name: 'Korean' },
  { id: 'VN', name: 'Vietnamese' },
  { id: 'GR', name: 'Greek' },
  { id: 'ES', name: 'Spanish' },
  { id: 'TR', name: 'Turkish' },
  { id: 'DE', name: 'German' },
  { id: 'RU', name: 'Russian' },
  { id: 'BR', name: 'Brazilian' },
];

export const dishes: FoodTag[] = [
  { id: 'PZ', name: 'Pizza' },
  { id: 'SS', name: 'Sushi' },
  { id: 'TC', name: 'Tacos' },
  { id: 'PR', name: 'Pasta' },
  { id: 'BR', name: 'Burger' },
  { id: 'CR', name: 'Curry' },
  { id: 'ST', name: 'Steak' },
  { id: 'SH', name: 'Sushi' },
  { id: 'RM', name: 'Ramen' },
  { id: 'PH', name: 'Pho' },
  { id: 'PT', name: 'Pad Thai' },
  { id: 'SC', name: 'Schnitzel' },
  { id: 'PL', name: 'Paella' },
  { id: 'MK', name: 'Moussaka' },
  { id: 'FB', name: 'Feijoada' },
];

export const ingredients: FoodTag[] = [
  { id: 'TM', name: 'Tomato' },
  { id: 'BS', name: 'Basil' },
  { id: 'CH', name: 'Cheese' },
  { id: 'CL', name: 'Cilantro' },
  { id: 'OL', name: 'Olives' },
  { id: 'GR', name: 'Garlic' },
  { id: 'ON', name: 'Onion' },
  { id: 'PT', name: 'Potato' },
  { id: 'CR', name: 'Carrot' },
  { id: 'BR', name: 'Broccoli' },
  { id: 'SP', name: 'Spinach' },
  { id: 'MS', name: 'Mushroom' },
  { id: 'BN', name: 'Bell Pepper' },
  { id: 'EG', name: 'Eggplant' },
  { id: 'ZM', name: 'Zucchini' },
];

// Helper functions to filter options based on search input
export const filterCuisines = (inputValue: string): Promise<FoodTag[]> => {
  return Promise.resolve(
    cuisines.filter((c) =>
      c.name.toLowerCase().includes(inputValue.toLowerCase())
    )
  );
};

export const filterDishes = (inputValue: string): Promise<FoodTag[]> => {
  return Promise.resolve(
    dishes.filter((d) =>
      d.name.toLowerCase().includes(inputValue.toLowerCase())
    )
  );
};

export const filterIngredients = (inputValue: string): Promise<FoodTag[]> => {
  return Promise.resolve(
    ingredients.filter((i) =>
      i.name.toLowerCase().includes(inputValue.toLowerCase())
    )
  );
};
