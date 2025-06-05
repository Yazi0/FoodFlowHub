import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { RestaurantCard } from "@/components/RestaurantCard";
import { ArrowRight } from "lucide-react";
import type { Restaurant } from "@shared/schema";

export function FeaturedRestaurants() {
  const [, navigate] = useLocation();
  
  const { data: restaurants, isLoading } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants?featured=true"],
  });

  const handleRestaurantClick = (restaurantId: number) => {
    navigate(`/restaurants/${restaurantId}`);
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-80 mb-4"></div>
              <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-48"></div>
            </div>
            <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded w-24"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-xl shadow-lg h-80">
                <div className="w-full h-48 bg-gray-200 dark:bg-slate-700 rounded-t-xl"></div>
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-gray-200 dark:bg-slate-700 rounded w-32"></div>
                  <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-24"></div>
                  <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-40"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Featured Restaurants</h2>
            <p className="text-gray-600 dark:text-gray-400">Top-rated places near you</p>
          </div>
          <Button 
            variant="ghost"
            onClick={() => navigate("/restaurants")}
            className="text-primary hover:text-primary/80 font-medium flex items-center"
          >
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants?.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onClick={() => handleRestaurantClick(restaurant.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
