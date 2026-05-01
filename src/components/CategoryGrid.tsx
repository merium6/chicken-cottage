import React from 'react';
import FoodCard from './FoodCard';
import { MenuItem } from '@/data/menu';

interface CategoryGridProps {
  items: MenuItem[];
  onAddToCart?: () => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ items, onAddToCart }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium text-muted-foreground mb-2">
          No items found
        </h3>
        <p className="text-muted-foreground">
          Try searching for something else or check another category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => (
        <FoodCard
          key={item.id}
          item={item}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default CategoryGrid;