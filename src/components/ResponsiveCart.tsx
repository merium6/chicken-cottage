import React, { useState } from 'react';
import { Tag, ShoppingBag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import CartItem from './CartItem';

const ResponsiveCart: React.FC = () => {
  const { state } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [selectedOrderPaymentMethod, setSelectedOrderPaymentMethod] = useState<string>('COD');
  const [paidAmount, setPaidAmount] = useState<number>(0);

  const deliveryFee = state.total > 500 ? 0 : 50;
  const tax = state.total * 0.08; // 8% tax
  const discount = appliedCoupon === 'SAVE10' ? state.total * 0.1 : 0;
  const finalTotal = state.total + deliveryFee + tax - discount;
  const cashback = Math.max(0, paidAmount - finalTotal);
  const remainingAmount = Math.max(0, finalTotal - paidAmount);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE10') {
      setAppliedCoupon('SAVE10');
      setCouponCode('');
    } else {
      setCouponCode('');
    }
  };

  const handleCheckout = () => {
    alert('Proceeding to checkout...');
  };

  return (
    <div className="sticky w-[500px] top-32 h-fit">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <ShoppingBag className="w-5 h-5" />
            Your Order ({state.itemCount} items)
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {state.items.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">
                Your cart is empty
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="max-h-64 overflow-y-auto space-y-2">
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
                    placeholder="Enter code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleApplyCoupon}
                    disabled={!couponCode}
                  >
                    Apply
                  </Button>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <Tag className="w-3 h-3" />
                    <span>Coupon applied!</span>
                  </div>
                )}
              </div>

              <Separator />

              {/* Payment Method */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={selectedOrderPaymentMethod === 'COD' ? 'default' : 'outline'}
                    size="sm"
                    className="flex items-center gap-2 text-xs h-10"
                    onClick={() => setSelectedOrderPaymentMethod('COD')}
                  >
                    <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                    COD
                  </Button>
                  <Button
                    variant={selectedOrderPaymentMethod === 'JazzCash' ? 'default' : 'outline'}
                    size="sm"
                    className="flex items-center gap-2 text-xs h-10"
                    onClick={() => setSelectedOrderPaymentMethod('JazzCash')}
                  >
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    JazzCash
                  </Button>
                  <Button
                    variant={selectedOrderPaymentMethod === 'EasyPaisa' ? 'default' : 'outline'}
                    size="sm"
                    className="flex items-center gap-2 text-xs h-10"
                    onClick={() => setSelectedOrderPaymentMethod('EasyPaisa')}
                  >
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    EasyPaisa
                  </Button>
                  <Button
                    variant={selectedOrderPaymentMethod === 'Card' ? 'default' : 'outline'}
                    size="sm"
                    className="flex items-center gap-2 text-xs h-10"
                    onClick={() => setSelectedOrderPaymentMethod('Card')}
                  >
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    Card
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Order Summary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span>₹{state.total.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax:</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount:</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                
                <Separator />
                
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span className="text-primary">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3">
                 <div className="space-y-2">
                   <label className="text-sm font-medium text-foreground">
                     Amount Paid
                   </label>
                   <Input
                     type="number"
                     placeholder="Enter amount paid"
                     value={paidAmount || ''}
                     onChange={(e) => setPaidAmount(Number(e.target.value) || 0)}
                     className="text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                   />
                 </div>
                 {paidAmount > 0 && (
                    <div className={`border rounded-lg p-3 ${
                      cashback > 0 
                        ? 'bg-green-50 border-green-200' 
                        : remainingAmount > 0 
                        ? 'bg-red-50 border-red-200' 
                        : 'bg-blue-50 border-blue-200'
                    }`}>
                      <div className="space-y-2">
                        {cashback > 0 ? (
                          <>
                            <div className="flex justify-between text-sm">
                              <span className="text-green-700 font-medium">Cashback:</span>
                              <span className="text-green-700 font-bold">₹{cashback.toFixed(2)}</span>
                            </div>
                          </>
                        ) : remainingAmount > 0 ? (
                          <>
                            <div className="flex justify-between text-sm">
                              <span className="text-red-700 font-medium">Remaining:</span>
                              <span className="text-red-700 font-bold">₹{remainingAmount.toFixed(2)}</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex justify-between text-sm">
                            <span className="text-blue-700 font-medium">Payment Complete:</span>
                            <span className="text-blue-700 font-bold">₹{finalTotal.toFixed(2)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
               </div>
              <Separator />

              <Button
                onClick={handleCheckout}
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold"
                size="lg"
              >
                Checkout
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ResponsiveCart;