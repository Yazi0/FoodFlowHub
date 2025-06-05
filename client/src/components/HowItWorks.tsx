import { Search, ShoppingCart, Truck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "1. Choose Restaurant",
      description: "Browse through hundreds of restaurants and find your favorite cuisine",
      color: "bg-primary bg-opacity-10 text-primary"
    },
    {
      icon: ShoppingCart,
      title: "2. Place Order",
      description: "Add items to your cart and proceed to checkout with secure payment",
      color: "bg-secondary bg-opacity-10 text-secondary"
    },
    {
      icon: Truck,
      title: "3. Fast Delivery",
      description: "Get your food delivered hot and fresh to your doorstep in 30 minutes",
      color: "bg-accent bg-opacity-10 text-accent"
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
          <p className="text-gray-600 dark:text-gray-400">Order food in 3 simple steps</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className={`${step.color} rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6`}>
                <step.icon className="text-2xl h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
