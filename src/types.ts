export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  flavorProfile: string;
  tags?: string[];
  nutritionalInfo?: {
    calories: string;
    protein: string;
    fat: string;
    carbs: string;
    sodium: string;
    fiber: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}
