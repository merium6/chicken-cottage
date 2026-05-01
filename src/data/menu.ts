export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isPopular?: boolean;
  isSoldOut?: boolean;
}

export const menuData: MenuItem[] = [
  // Pizza
  // {
  //   id: 'pizza-1',
  //   name: 'Margherita Pizza',
  //   description: 'Fresh tomatoes, mozzarella cheese, basil leaves, olive oil',
  //   price: 599,
  //   image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
  //   category: 'Pizza',
  //   isPopular: true
  // },
  {
    id: 'pizza-2',
    name: 'Pepperoni Supreme',
    description: 'Pepperoni, mozzarella cheese, tomato sauce, oregano',
    price: 799,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    category: 'Pizza'
  },
  {
    id: 'pizza-3',
    name: 'BBQ Chicken Pizza',
    description: 'BBQ chicken, red onions, cilantro, BBQ sauce, mozzarella',
    price: 899,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    category: 'Pizza'
  },
  {
    id: 'pizza-4',
    name: 'Pepperoni Supreme',
    description: 'Pepperoni, mozzarella cheese, tomato sauce, oregano',
    price: 799,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    category: 'Pizza'
  },
  {
    id: 'pizza-5',
    name: 'BBQ Chicken Pizza',
    description: 'BBQ chicken, red onions, cilantro, BBQ sauce, mozzarella',
    price: 899,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    category: 'Pizza'
  },



  // Burgers
  {
    id: 'burger-1',
    name: 'Classic Beef Burger',
    description: 'Beef patty, lettuce, tomato, onion, pickles, special sauce',
    price: 499,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    category: 'Burgers',
    isPopular: true
  },
  {
    id: 'burger-2',
    name: 'Chicken Deluxe',
    description: 'Grilled chicken breast, cheese, lettuce, tomato, mayo',
    price: 549,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
    category: 'Burgers'
  },
  {
    id: 'burger-3',
    name: 'Double Cheese Burger',
    description: 'Two beef patties, double cheese, lettuce, onion, special sauce',
    price: 699,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',
    category: 'Burgers'
  },

  // Starters
  {
    id: 'starter-1',
    name: 'Chicken Wings',
    description: 'Spicy buffalo wings with ranch dipping sauce',
    price: 399,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop',
    category: 'Starters',
    isPopular: true
  },
  {
    id: 'starter-2',
    name: 'Mozzarella Sticks',
    description: 'Crispy breaded mozzarella with marinara sauce',
    price: 349,
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&h=300&fit=crop',
    category: 'Starters'
  },
  {
    id: 'starter-3',
    name: 'Onion Rings',
    description: 'Golden crispy onion rings with spicy mayo',
    price: 299,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop',
    category: 'Starters'
  },

  // Salads
  {
    id: 'salad-1',
    name: 'Caesar Salad',
    description: 'Romaine lettuce, parmesan, croutons, caesar dressing',
    price: 449,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
    category: 'Salads'
  },
  {
    id: 'salad-2',
    name: 'Greek Salad',
    description: 'Mixed greens, feta, olives, tomatoes, cucumber, olive oil',
    price: 499,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
    category: 'Salads'
  },

  // Drinks
  {
    id: 'drink-1',
    name: 'Coca Cola',
    description: 'Classic Coca Cola - 330ml can',
    price: 99,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop',
    category: 'Drinks'
  },
  // {
  //   id: 'drink-2',
  //   name: 'Fresh Orange Juice',
  //   description: 'Freshly squeezed orange juice - 250ml',
  //   price: 149,
  //   image: 'https://images.unsplash.com/photo-1534353341328-a96ce6654e79?w=400&h=300&fit=crop',
  //   category: 'Drinks'
  // },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Chocolate Brownie',
    description: 'Rich chocolate brownie with vanilla ice cream',
    price: 299,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
    category: 'Desserts'
  },
  {
    id: 'dessert-2',
    name: 'Cheesecake',
    description: 'Classic New York style cheesecake with berry compote',
    price: 349,
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&h=300&fit=crop',
    category: 'Desserts'
  },

  // Sides
  {
    id: 'side-1',
    name: 'French Fries',
    description: 'Crispy golden french fries with ketchup',
    price: 199,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop',
    category: 'Sides'
  },
  {
    id: 'side-2',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and herbs',
    price: 149,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop',
    category: 'Sides'
  }
];

export const categories = ['Pizza', 'Burgers', 'Starters', 'Salads', 'Drinks', 'Desserts', 'Sides'];


