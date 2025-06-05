import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Star, Clock, DollarSign, Plus, Minus } from "lucide-react";
import { useState } from "react";
import type { Restaurant, MenuItem } from "@shared/schema";

export default function RestaurantDetail() {
  const [match, params] = useRoute("/restaurants/:id");
  const restaurantId = params?.id ? parseInt(params.id) : 0;
  const { addItem } = useCart();
  const { toast } = useToast();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const { data: restaurant, isLoading: restaurantLoading } = useQuery<Restaurant>({
    queryKey: [`/api/restaurants/${restaurantId}`],
    enabled: !!restaurantId,
  });

  const { data: menuItems, isLoading: menuLoading } = useQuery<MenuItem[]>({
    queryKey: [`/api/restaurants/${restaurantId}/menu`],
    enabled: !!restaurantId,
  });

  const isLoading = restaurantLoading || menuLoading;

  if (!match || !restaurantId) {
    return <div>Restaurant not found</div>;
  }

  const handleAddToCart = (item: MenuItem) => {
    const quantity = quantities[item.id] || 1;
    for (let i = 0; i < quantity; i++) {
      addItem(item, restaurant?.name);
    }
    
    toast({
      title: "Added to cart",
      description: `${quantity}x ${item.name} added to your cart`,
    });
    
    setQuantities(prev => ({ ...prev, [item.id]: 1 }));
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(1, (prev[itemId] || 1) + delta)
    }));
  };

  // Group menu items by category
  const groupedMenuItems = menuItems?.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>) || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="w-full h-64 bg-gray-200 dark:bg-slate-700"></div>
            <div className="p-8 space-y-4">
              <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-64"></div>
              <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-48"></div>
              <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-96"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Restaurant not found</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Restaurant Header */}
        <Card className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden mb-8 border-0">
          <img 
            src={restaurant.image} 
            alt={restaurant.name}
            className="w-full h-64 object-cover"
          />
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{restaurant.name}</h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">{restaurant.cuisine}</p>
                {restaurant.description && (
                  <p className="text-gray-600 dark:text-gray-400">{restaurant.description}</p>
                )}
              </div>
              <div className="flex items-center space-x-1 mt-4 md:mt-0">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-xl font-semibold text-gray-900 dark:text-white">{restaurant.rating}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-4 w-4 mr-1" />
                <span>${restaurant.deliveryFee} delivery</span>
              </div>
              {restaurant.featured && (
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Featured
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Menu */}
        <div className="space-y-8">
          {Object.entries(groupedMenuItems).map(([category, items]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {items.map((item) => (
                  <Card key={item.id} className="bg-white dark:bg-slate-900 border-0">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {item.name}
                          </h3>
                          {item.description && (
                            <p className="text-gray-600 dark:text-gray-400 mb-3">
                              {item.description}
                            </p>
                          )}
                          <p className="text-xl font-bold text-primary mb-4">
                            ${item.price}
                          </p>
                          
                          <div className="flex items-center gap-2">
                            <div className="flex items-center border rounded-lg">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="h-8 w-8 p-0"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="px-3 py-1 text-sm font-medium">
                                {quantities[item.id] || 1}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            
                            <Button
                              onClick={() => handleAddToCart(item)}
                              className="bg-primary hover:bg-primary/90 text-white"
                              disabled={!item.available}
                            >
                              {item.available ? "Add to Cart" : "Unavailable"}
                            </Button>
                          </div>
                        </div>
                        
                        {item.image && (
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-24 h-24 object-cover rounded-lg ml-4"
                          />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {Object.keys(groupedMenuItems).length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No menu items available for this restaurant.
            </p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}
