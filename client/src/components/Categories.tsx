import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import type { Category } from "@shared/schema";

export function Categories() {
  const [, navigate] = useLocation();
  
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleCategoryClick = (categoryId: number) => {
    navigate(`/restaurants?category=${categoryId}`);
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-48 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-6 bg-gray-50 dark:bg-slate-800 rounded-xl">
                <div className="w-16 h-16 bg-gray-200 dark:bg-slate-700 rounded-full mx-auto mb-3"></div>
                <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-16 mx-auto mb-2"></div>
                <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded w-12 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Popular Categories</h2>
          <p className="text-gray-600 dark:text-gray-400">Discover your favorite cuisines</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories?.map((category) => (
            <Card
              key={category.id}
              className="group cursor-pointer text-center p-6 bg-gray-50 dark:bg-slate-800 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 border-0"
              onClick={() => handleCategoryClick(category.id)}
            >
              <img 
                src={category.image} 
                alt={category.name}
                className="w-16 h-16 object-cover rounded-full mx-auto mb-3 group-hover:scale-110 transition-transform"
              />
              <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{category.restaurantCount}+ places</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
