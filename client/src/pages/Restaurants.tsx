import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RestaurantCard } from "@/components/RestaurantCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X } from "lucide-react";
import type { Restaurant, Category } from "@shared/schema";
import type { SearchFilters } from "@/lib/types";

export default function Restaurants() {
  const [location, navigate] = useLocation();
  const [filters, setFilters] = useState<SearchFilters>({});
  const [searchQuery, setSearchQuery] = useState("");

  // Parse URL parameters on component mount
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1] || '');
    const newFilters: SearchFilters = {};
    
    if (params.get('category')) {
      newFilters.category = parseInt(params.get('category')!);
    }
    if (params.get('search')) {
      newFilters.search = params.get('search')!;
      setSearchQuery(params.get('search')!);
    }
    if (params.get('featured')) {
      newFilters.featured = params.get('featured') === 'true';
    }
    
    setFilters(newFilters);
  }, [location]);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const buildQueryString = (newFilters: SearchFilters) => {
    const params = new URLSearchParams();
    if (newFilters.category) params.set('category', newFilters.category.toString());
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.featured) params.set('featured', 'true');
    return params.toString();
  };

  const { data: restaurants, isLoading } = useQuery<Restaurant[]>({
    queryKey: [`/api/restaurants?${buildQueryString(filters)}`],
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const newFilters = { ...filters, search: searchQuery.trim() || undefined };
    setFilters(newFilters);
    const queryString = buildQueryString(newFilters);
    navigate(`/restaurants${queryString ? `?${queryString}` : ''}`);
  };

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    const queryString = buildQueryString(newFilters);
    navigate(`/restaurants${queryString ? `?${queryString}` : ''}`);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery("");
    navigate("/restaurants");
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== undefined);

  const selectedCategory = categories?.find(cat => cat.id === filters.category);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Restaurants</h1>
          
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <Input
                type="text"
                placeholder="Search restaurants or cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit">
                <Search className="h-4 w-4" />
              </Button>
            </form>
            
            <div className="flex gap-2">
              <Select
                value={filters.category?.toString() || "all"}
                onValueChange={(value) => handleFilterChange('category', value === "all" ? undefined : parseInt(value))}
              >
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories?.map((category) => (
                    <SelectItem key={category.id} value={category.id.toString()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button
                variant={filters.featured ? "default" : "outline"}
                onClick={() => handleFilterChange('featured', !filters.featured || undefined)}
              >
                Featured
              </Button>
            </div>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.search && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Search: {filters.search}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => handleFilterChange('search', undefined)}
                  />
                </Badge>
              )}
              {selectedCategory && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Category: {selectedCategory.name}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => handleFilterChange('category', undefined)}
                  />
                </Badge>
              )}
              {filters.featured && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Featured Only
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => handleFilterChange('featured', undefined)}
                  />
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear All
              </Button>
            </div>
          )}
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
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
        ) : restaurants?.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No restaurants found matching your criteria.
            </p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants?.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => navigate(`/restaurants/${restaurant.id}`)}
              />
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}
