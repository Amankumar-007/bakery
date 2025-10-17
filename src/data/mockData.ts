import { Category, Product, CustomizationOption } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'Pastries', description: 'Fresh baked pastries made daily' },
  { id: '2', name: 'Cakes', description: 'Custom cakes for every occasion' },
  { id: '3', name: 'Breads', description: 'Artisan breads baked fresh' },
  { id: '4', name: 'Cookies', description: 'Delicious cookies in various flavors' }
];

export const products: Product[] = [
  {
    id: '1',
    category_id: '1',
    name: 'Croissant',
    description: 'Buttery, flaky French pastry',
    base_price: 3.50,
    image_url: 'https://images.pexels.com/photos/461431/pexels-photo-461431.jpeg',
    is_customizable: true
  },
  {
    id: '2',
    category_id: '1',
    name: 'Pain au Chocolat',
    description: 'Croissant filled with rich chocolate',
    base_price: 4.00,
    image_url: 'https://images.pexels.com/photos/3434526/pexels-photo-3434526.jpeg',
    is_customizable: false
  },
  {
    id: '3',
    category_id: '2',
    name: 'Chocolate Cake',
    description: 'Rich, moist chocolate cake',
    base_price: 35.00,
    image_url: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_customizable: true
  },
  {
    id: '4',
    category_id: '2',
    name: 'Red Velvet Cake',
    description: 'Classic red velvet with cream cheese frosting',
    base_price: 40.00,
    image_url: 'https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_customizable: true
  },
  {
    id: '5',
    category_id: '3',
    name: 'Sourdough Loaf',
    description: 'Traditional sourdough bread',
    base_price: 6.50,
    image_url: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_customizable: false
  },
  {
    id: '6',
    category_id: '3',
    name: 'Baguette',
    description: 'Classic French baguette',
    base_price: 4.50,
    image_url: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_customizable: false
  },
  {
    id: '7',
    category_id: '4',
    name: 'Chocolate Chip Cookies',
    description: 'Classic cookies with chocolate chips',
    base_price: 2.50,
    image_url: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_customizable: true
  },
  {
    id: '8',
    category_id: '4',
    name: 'Macaron Box',
    description: 'Assorted French macarons (6 pack)',
    base_price: 18.00,
    image_url: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_customizable: true
  }
];

export const customizationOptions: CustomizationOption[] = [
  { id: '1', product_id: '1', option_type: 'filling', option_name: 'Almond Cream', price_modifier: 1.00 },
  { id: '2', product_id: '1', option_type: 'filling', option_name: 'Chocolate', price_modifier: 1.00 },
  { id: '3', product_id: '3', option_type: 'size', option_name: '8 inch', price_modifier: 0 },
  { id: '4', product_id: '3', option_type: 'size', option_name: '10 inch', price_modifier: 15.00 },
  { id: '5', product_id: '3', option_type: 'frosting', option_name: 'Buttercream', price_modifier: 0 },
  { id: '6', product_id: '3', option_type: 'frosting', option_name: 'Ganache', price_modifier: 5.00 },
  { id: '7', product_id: '4', option_type: 'size', option_name: '8 inch', price_modifier: 0 },
  { id: '8', product_id: '4', option_type: 'size', option_name: '10 inch', price_modifier: 15.00 },
  { id: '9', product_id: '7', option_type: 'quantity', option_name: '6 cookies', price_modifier: 0 },
  { id: '10', product_id: '7', option_type: 'quantity', option_name: '12 cookies', price_modifier: 12.00 },
  { id: '11', product_id: '8', option_type: 'flavors', option_name: 'Classic Mix', price_modifier: 0 },
  { id: '12', product_id: '8', option_type: 'flavors', option_name: 'Premium Mix', price_modifier: 6.00 }
];
