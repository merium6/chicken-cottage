import React, { useState } from 'react';
import { X, ShoppingBag, Tag } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import CartItem from './CartItem';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const deliveryFee = state.total > 500 ? 0 : 50;
  const tax = state.total * 0.08; // 8% tax
  const discount = appliedCoupon === 'SAVE10' ? state.total * 0.1 : 0;
  const finalTotal = state.total + deliveryFee + tax - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE10') {
      setAppliedCoupon('SAVE10');
      setCouponCode('');
    } else {
      // In a real app, you'd show an error message
      setCouponCode('');
    }
  };

  const handleCheckout = () => {
    // In a real app, this would navigate to checkout
    alert('Proceeding to checkout...');
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md lg:max-w-2xl xl:max-w-3xl 2xl:max-w-4xl p-0 flex flex-col">
        <SheetHeader className="p-6 pb-0">
          <SheetTitle className="flex items-center gap-2 text-primary">
            <ShoppingBag className="w-5 h-5" />
            Your Order ({state.itemCount} items)
          </SheetTitle>
          <SheetDescription>
            Review your order and proceed to checkout
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-auto p-6">
          {state.items.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Your cart is empty
              </h3>
              <p className="text-muted-foreground">
                Add some delicious items to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Cart Items */}
              <div className="space-y-2">
                {state.items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>

              <Separator />

              {/* Coupon Code */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Coupon Code
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    onClick={handleApplyCoupon}
                    disabled={!couponCode}
                  >
                    Apply
                  </Button>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <Tag className="w-4 h-4" />
                    <span>Coupon "{appliedCoupon}" applied!</span>
                  </div>
                )}
              </div>

              <Separator />

              {/* Order Summary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="text-foreground">₹{state.total.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Delivery: {state.total > 500 ? '(Free above ₹500)' : ''}
                  </span>
                  <span className="text-foreground">
                    {deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (8%):</span>
                  <span className="text-foreground">₹{tax.toFixed(2)}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount:</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                
                <Separator />
                
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-foreground">Total:</span>
                  <span className="text-primary">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {state.items.length > 0 && (
          <div className="p-6 border-t">
            <Button
              onClick={handleCheckout}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-3"
              size="lg"
            >
              Checkout - ₹{finalTotal.toFixed(2)}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;