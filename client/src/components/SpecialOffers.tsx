import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function SpecialOffers() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Special Offers</h2>
          <p className="text-gray-600 dark:text-gray-400">Limited time deals you can't miss</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-r from-primary to-orange-500 rounded-xl p-8 text-white relative overflow-hidden border-0">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">Free Delivery Weekend</h3>
              <p className="text-white text-opacity-90 mb-4">
                Get free delivery on all orders this weekend. No minimum order required!
              </p>
              <Button className="bg-white text-primary hover:bg-gray-100 transition-colors">
                Order Now
              </Button>
            </div>
            <div className="absolute right-0 top-0 w-32 h-32 bg-white bg-opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
          </Card>
          
          <Card className="bg-gradient-to-r from-secondary to-green-600 rounded-xl p-8 text-white relative overflow-hidden border-0">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">50% Off First Order</h3>
              <p className="text-white text-opacity-90 mb-4">
                New customers get 50% off their first order. Use code WELCOME50.
              </p>
              <Button className="bg-white text-secondary hover:bg-gray-100 transition-colors">
                Claim Offer
              </Button>
            </div>
            <div className="absolute right-0 top-0 w-32 h-32 bg-white bg-opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
          </Card>
        </div>
      </div>
    </section>
  );
}
