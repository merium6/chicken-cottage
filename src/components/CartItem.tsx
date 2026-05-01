import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartItem as CartItemType, useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { dispatch } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch({ type: "REMOVE_ITEM", payload: item.id });
    } else {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: { id: item.id, quantity: newQuantity },
      });
    }
  };

  const handleRemove = () => {
    dispatch({ type: "REMOVE_ITEM", payload: item.id });
  };

  return (
    <div className="flex items-center gap-3 py-3 border-b last:border-b-0">
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 object-cover rounded-lg"
      />

      <div className="flex-1">
        <h4 className="font-medium text-sm text-foreground line-clamp-1">
          {item.name}
        </h4>
        <p className="text-primary font-bold text-sm">₹{item.price}</p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="w-8 h-8"
          onClick={() => handleQuantityChange(item.quantity - 1)}
        >
          <Minus className="w-3 h-3" />
        </Button>

        <span className="w-8 text-center text-sm font-medium">
          {item.quantity}
        </span>

        <Button
          variant="outline"
          size="icon"
          className="w-8 h-8"
          onClick={() => handleQuantityChange(item.quantity + 1)}
        >
          <Plus className="w-3 h-3" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="w-8 h-8 text-destructive bg-destructive/10 hover:text-white"
          onClick={handleRemove}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
};

export default CartItem;
