import React from "react";
import { Heart, Plus } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

interface FoodCardProps {
  item: MenuItem;
  onAddToCart?: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ item, onAddToCart }) => {
  const { dispatch } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
      },
    });

    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
      className: "bg-green-100/50 text-green-950 text-base",
      duration: 2000,
    });
    onAddToCart?.();
  };

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-45 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {item.isPopular && (
            <Badge variant="destructive" className="bg-accent text-white">
              Popular
            </Badge>
          )}
          {item.isSoldOut && (
            <Badge variant="secondary" className="bg-gray-500 text-white">
              Sold Out
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm hover:bg-white/90"
        >
          <Heart className="w-4 h-4" />
        </Button>

        {/* Sold Out Overlay */}
        {item.isSoldOut && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">SOLD OUT</span>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-1">
          {item.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-xl text-primary">₹{item.price}</span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={item.isSoldOut}
          className="w-full bg-accent hover:bg-accent/90 text-white font-medium"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FoodCard;
