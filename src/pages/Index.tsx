import React, { useState, useMemo } from 'react';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import BillDetailsForm from '@/components/BillDetailsForm';
import TabsBar from '@/components/TabsBar';
import CategoryGrid from '@/components/CategoryGrid';
import CartDrawer from '@/components/CartDrawer';
import ResponsiveCart from '@/components/ResponsiveCart';
import { menuData, categories } from '@/data/menu';

const Index = () => {
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Filter items based on category and search query
  const filteredItems = useMemo(() => {
    let items = menuData.filter(item => item.category === activeCategory);
    
    if (searchQuery) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return items;
  }, [activeCategory, searchQuery]);

  const handleAddToCart = () => {
    // On mobile, open cart drawer when item is added
    if (window.innerWidth < 1024) {
      setIsCartOpen(true);
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-cc-light-gray">
        {/* Header */}
        <Header 
          onCartToggle={() => setIsCartOpen(true)}
          onSearch={setSearchQuery}
        />

        {/* Bill Details Form */}
        <BillDetailsForm />

        {/* Tabs Navigation */}
        <TabsBar 
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Main Content */}
        <div className="px-8 py-6">
          <div className="flex gap-6">
            {/* Food Items Grid */}
            <div className="flex-1">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary mb-2">
                  {activeCategory}
                </h2>
                <p className="text-muted-foreground">
                  {searchQuery 
                    ? `Search results for "${searchQuery}" in ${activeCategory}`
                    : `Discover our delicious ${activeCategory.toLowerCase()}`
                  }
                </p>
              </div>
              
              <CategoryGrid 
                items={filteredItems}
                onAddToCart={handleAddToCart}
              />
            </div>

            {/* Desktop Cart Sidebar with Pending Bills */}
            <div className="hidden lg:block">
              <div className="flex gap-6">
                {/* Your Order Section */}
                <div className="flex-1">
                  <ResponsiveCart />
                </div>
                
                {/* Pending Bills Tables */}
                <div className="w-96 space-y-4">
                  {/* Dine in Pending Bills */}
                  <div className="bg-white rounded-lg shadow-lg border">
                    <div className="bg-blue-50 border-b px-4 py-3">
                      <h3 className="text-sm font-semibold text-blue-900">
                        Dine in Pending Bills
                      </h3>
                    </div>
                    <div className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Host
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Table
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Bill No
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Amount
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Payment
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50 transition-colors">
                              <td className="px-3 py-2 whitespace-nowrap">
                                <div className="flex items-center">
                                  <span className="text-xs font-medium text-gray-900">nadia</span>
                                </div>
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                                05-T
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                                39237
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs font-semibold text-gray-900">
                                ₹3395
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                  COD
                                </span>
                              </td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors">
                              <td className="px-3 py-2 whitespace-nowrap">
                                <div className="flex items-center">
                                  <span className="text-xs font-medium text-gray-900">nadia</span>
                                </div>
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                                03-T
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                                39239
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs font-semibold text-gray-900">
                                ₹1697
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  JazzCash
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Delivery & Takeaway Pending Bills */}
                  <div className="bg-white rounded-lg shadow-lg border">
                                       <div className="bg-red-50 border-b px-4 py-3">
                     <h3 className="text-sm font-semibold text-red-900">
                       Delivery & Takeaway Pending Bills
                     </h3>
                   </div>
                    <div className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Host
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Table
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Bill No
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Amount
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                Payment
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50 transition-colors">
                              <td className="px-3 py-2 whitespace-nowrap">
                                <div className="flex items-center">
                                  <span className="text-xs font-medium text-gray-900">sanwal</span>
                                </div>
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-500">
                                -
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                                39227
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-xs font-semibold text-gray-900">
                                ₹1096
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                  COD
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Cart Drawer */}
        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />
      </div>
    </CartProvider>
  );
};

export default Index;
