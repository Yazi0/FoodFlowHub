import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search } from "lucide-react";

export function Hero() {
  const [, navigate] = useLocation();
  const [address, setAddress] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (address.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(address.trim())}`);
    } else {
      navigate("/restaurants");
    }
  };

  return (
    <section className="relative bg-gradient-to-r from-primary to-orange-500 dark:from-slate-800 dark:to-slate-700 py-20">
      <div className="absolute inset-0 bg-black bg-opacity-10 dark:bg-opacity-30"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Delicious Food <br />
          <span className="text-yellow-300">Delivered Fast</span>
        </h1>
        <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
          Order from your favorite restaurants and get fresh food delivered to your doorstep in 30 minutes or less.
        </p>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg p-2 flex">
          <div className="flex-1 flex items-center">
            <MapPin className="text-gray-400 ml-4 mr-2 h-5 w-5" />
            <Input
              type="text"
              placeholder="Enter your delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="flex-1 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          <Button 
            type="submit"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg transition-colors font-medium"
          >
            <Search className="mr-2 h-4 w-4" />
            Find Food
          </Button>
        </form>
      </div>
    </section>
  );
}
