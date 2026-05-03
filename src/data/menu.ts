export interface MenuItem {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: number;
  category: string;
  color: string;
  initials: string;
}

export const categories = [
  { id: 'burgerlar', uz: 'Burgerlar', ru: 'Бургеры', en: 'Burgers' },
  { id: 'combo', uz: 'Combo Set', ru: 'Комбо', en: 'Combo' },
  { id: 'lavash', uz: 'Lavash', ru: 'Лаваш', en: 'Lavash' },
  { id: 'salatlar', uz: 'Salatlar', ru: 'Салаты', en: 'Salads' },
  { id: 'ichimliklar', uz: 'Ichimliklar', ru: 'Напитки', en: 'Drinks' },
  { id: 'dessert', uz: 'Dessert', ru: 'Десерт', en: 'Dessert' },
  { id: 'kids', uz: 'Kids Meal', ru: 'Детское меню', en: 'Kids' },
];

export const menuItems: MenuItem[] = [
  // Burgerlar
  {
    id: 'b1',
    category: 'burgerlar',
    name: { uz: 'Classic Burger', ru: 'Классический Бургер', en: 'Classic Burger' },
    description: { uz: 'Suvli mol go\'shti, sir va yangi sabzavotlar', ru: 'Сочная говядина, сыр и свежие овощи', en: 'Juicy beef, cheese and fresh vegetables' },
    price: 25000,
    color: 'bg-red-600',
    initials: 'CB'
  },
  {
    id: 'b2',
    category: 'burgerlar',
    name: { uz: 'Spicy Burger', ru: 'Острый Бургер', en: 'Spicy Burger' },
    description: { uz: 'Achchiq sous va xalapeno bilan', ru: 'С острым соусом и халапеньо', en: 'With spicy sauce and jalapeno' },
    price: 28000,
    color: 'bg-red-700',
    initials: 'SB'
  },
  {
    id: 'b3',
    category: 'burgerlar',
    name: { uz: 'Double Cheese', ru: 'Дабл Чизбургер', en: 'Double Cheese' },
    description: { uz: 'Ikki barobar go\'sht va ko\'p pishloq', ru: 'Двойное мясо и много сыра', en: 'Double meat and lot of cheese' },
    price: 35000,
    color: 'bg-orange-600',
    initials: 'DC'
  },
  // Combo
  {
    id: 'c1',
    category: 'combo',
    name: { uz: 'Small Combo', ru: 'Малый Комбо', en: 'Small Combo' },
    description: { uz: 'Burger, fri va ichimlik', ru: 'Бургер, фри и напиток', en: 'Burger, fries and drink' },
    price: 45000,
    color: 'bg-yellow-600',
    initials: 'SC'
  },
  // Lavash
  {
    id: 'l1',
    category: 'lavash',
    name: { uz: 'Classic Lavash', ru: 'Классический Лаваш', en: 'Classic Lavash' },
    description: { uz: 'Pishirilgan go\'sht va sabzavotlar', ru: 'Жареное мясо и овощи', en: 'Grilled meat and vegetables' },
    price: 24000,
    color: 'bg-green-600',
    initials: 'CL'
  },
  // Ichimliklar
  {
    id: 'd1',
    category: 'ichimliklar',
    name: { uz: 'Coca-Cola 0.5', ru: 'Кока-Кола 0.5', en: 'Coca-Cola 0.5' },
    description: { uz: 'Muzdek gazlangan ichimlik', ru: 'Холодный газированный напиток', en: 'Cold carbonated drink' },
    price: 8000,
    color: 'bg-black',
    initials: 'CC'
  }
];
