import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Users, Clock, Heart, Star, Award } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "50,000+" },
    { icon: Utensils, label: "Partner Restaurants", value: "1,000+" },
    { icon: Clock, label: "Average Delivery", value: "25 min" },
    { icon: Star, label: "Customer Rating", value: "4.8/5" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Quality First",
      description: "We partner with the best restaurants to ensure you get fresh, delicious food every time."
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Our efficient delivery network ensures your food arrives hot and on time, every time."
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our priority. We're here 24/7 to make your experience perfect."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We continuously improve our service to provide the best food delivery experience."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About FoodHub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We're passionate about connecting you with the best food in your city. Founded in 2020, 
            FoodHub has grown to become the leading food delivery platform, serving delicious meals 
            from your favorite local restaurants.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 bg-white dark:bg-slate-800 border-0">
              <CardContent className="p-0">
                <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                FoodHub started with a simple idea: everyone deserves access to great food, 
                delivered quickly and affordably. What began as a small startup has grown into 
                a platform that serves thousands of customers daily.
              </p>
              <p>
                We believe that food brings people together, and our mission is to make it easier 
                for you to enjoy meals from your favorite restaurants, whether you're at home, 
                at work, or anywhere in between.
              </p>
              <p>
                Today, we're proud to partner with over 1,000 restaurants and have delivered 
                millions of meals to happy customers across the city.
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop" 
              alt="Restaurant kitchen"
              className="rounded-xl shadow-lg w-full h-80 object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 bg-white dark:bg-slate-800 border-0 text-center">
                <CardContent className="p-0">
                  <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Join Our Journey
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            We're always looking for passionate people to join our team. If you love food 
            and want to help us revolutionize food delivery, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg transition-colors font-medium"
            >
              Contact Us
            </a>
            <a 
              href="#" 
              className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg transition-colors font-medium"
            >
              View Careers
            </a>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}