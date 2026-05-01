import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { categories } from '@/data/menu';

interface TabsBarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const TabsBar: React.FC<TabsBarProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="bg-white shadow-sm border-b sticky top-16 z-40">
      <div className="px-8 py-2">
        <Tabs value={activeCategory} onValueChange={onCategoryChange} className="w-full">
          <TabsList className="grid grid-cols-7 lg:flex lg:justify-start bg-muted/30 p-4 rounded-lg">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="text-sm font-medium whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-white transition-all duration-200 hover:bg-primary/10"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
};

export default TabsBar;