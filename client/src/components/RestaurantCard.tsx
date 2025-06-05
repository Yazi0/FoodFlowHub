import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, DollarSign } from "lucide-react";
import type { Restaurant } from "@shared/schema";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick?: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <Card 
      className="bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border-0"
      onClick={onClick}
    >
      <img 
        src={restaurant.image} 
        alt={restaurant.name}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{restaurant.name}</h3>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-gray-600 dark:text-gray-400 font-medium">{restaurant.rating}</span>
          </div>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mb-3">{restaurant.cuisine}</p>
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
            <DollarSign className="h-4 w-4 mr-1" />
            <span>${restaurant.deliveryFee} delivery</span>
          </div>
        </div>
        {restaurant.featured && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
              Featured
            </Badge>
          </div>
        )}
        {restaurant.description && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">{restaurant.description}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
