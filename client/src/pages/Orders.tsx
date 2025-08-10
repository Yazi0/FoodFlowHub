import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Package, Clock, CheckCircle, XCircle, Repeat } from "lucide-react";

export default function Orders() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-48"></div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-xl p-6">
                <div className="space-y-3">
                  <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-32"></div>
                  <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-48"></div>
                  <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-24"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Mock orders data since we don't have a real orders system yet
  const orders = [
    {
      id: "ORD-001",
      restaurantName: "Bella Vista",
      items: ["Margherita Pizza", "Caesar Salad"],
      total: 33.98,
      status: "delivered",
      orderDate: "2024-01-15T18:30:00Z",
      deliveryTime: "25 min",
    },
    {
      id: "ORD-002", 
      restaurantName: "Tokyo Express",
      items: ["Salmon Roll", "Miso Soup"],
      total: 19.98,
      status: "preparing",
      orderDate: "2024-01-16T12:15:00Z",
      deliveryTime: "30 min",
    },
    {
      id: "ORD-003",
      restaurantName: "Burger Heaven", 
      items: ["Classic Cheeseburger", "Sweet Potato Fries"],
      total: 22.98,
      status: "cancelled",
      orderDate: "2024-01-14T19:45:00Z",
      deliveryTime: "20 min",
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "preparing":
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case "cancelled":
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "delivered":
        return "default";
      case "preparing":
        return "secondary";
      case "cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Orders</h1>
        
        {orders.length === 0 ? (
          <Card className="bg-white dark:bg-slate-800 border-0 text-center p-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No orders yet
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              When you place your first order, it will appear here.
            </p>
            <Button 
              onClick={() => window.location.href = "/restaurants"}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Browse Restaurants
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="bg-white dark:bg-slate-800 border-0">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-gray-900 dark:text-white">
                      Order #{order.id}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(order.status)}
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {order.restaurantName}
                      </h3>
                      <div className="space-y-1">
                        {order.items.map((item, index) => (
                          <p key={index} className="text-gray-600 dark:text-gray-400">
                            {item}
                          </p>
                        ))}
                      </div>
                      <p className="font-semibold text-gray-900 dark:text-white mt-3">
                        Total: ${order.total.toFixed(2)}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Order Date</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {new Date(order.orderDate).toLocaleDateString()} at{" "}
                          {new Date(order.orderDate).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Delivery Time</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {order.deliveryTime}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200 dark:border-slate-700">
                    {order.status === "delivered" && (
                      <Button variant="outline" size="sm">
                        <Repeat className="h-4 w-4 mr-2" />
                        Reorder
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}