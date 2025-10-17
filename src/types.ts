export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  base_price: number;
  image_url: string;
  is_customizable: boolean;
  rating?: number;
}

export interface CustomizationOption {
  id: string;
  product_id: string;
  option_type: string;
  option_name: string;
  price_modifier: number;
}

export interface CartItem {
  product: Product;
  customizations: CustomizationOption[];
  quantity: number;
}
