import React, { useState } from 'react';
import { Search, ShoppingCart, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';

interface HeaderProps {
  onCartToggle: () => void;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onCartToggle, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const { state } = useCart();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">CC</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-xl">Chicken Cottage</h1>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={`pl-10 bg-white/90 backdrop-blur-sm border-0 transition-all duration-300 ${
                  searchFocused ? 'bg-white shadow-lg' : ''
                }`}
              />
            </div>
          </div>

          {/* Cart Button - Only visible on mobile and tablet */}
          <Button
            variant="outline"
            size="sm"
            onClick={onCartToggle}
            className="relative bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm lg:hidden"
          >
            <ShoppingCart className="w-5 h-5" />
            {state.itemCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent"
              >
                {state.itemCount}
              </Badge>
            )}
            <span className="hidden sm:inline ml-2">
              ₹{state.total.toFixed(2)}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;