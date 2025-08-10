import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Calendar, MapPin, Phone, Edit } from "lucide-react";

export default function Profile() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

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
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-48"></div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 bg-gray-200 dark:bg-slate-700 rounded-full"></div>
                <div className="space-y-3">
                  <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-48"></div>
                  <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-32"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const getUserInitials = () => {
    if (!user?.firstName && !user?.lastName) return "U";
    return `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Profile</h1>
        
        {/* Profile Card */}
        <Card className="bg-white dark:bg-slate-800 mb-8 border-0">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white">Profile Information</span>
              <Edit className="h-5 w-5 text-gray-400 cursor-pointer hover:text-primary transition-colors" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-6 mb-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={user?.profileImageUrl || ""} alt={user?.firstName || "User"} />
                <AvatarFallback className="bg-primary text-white text-xl">
                  {getUserInitials()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {user?.firstName} {user?.lastName}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">{user?.email}</p>
                <Badge className="mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                  Active Member
                </Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user?.firstName} {user?.lastName}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                    <p className="font-medium text-gray-900 dark:text-white">{user?.email}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Member Since</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently"}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Delivery Address</p>
                    <p className="font-medium text-gray-900 dark:text-white">Not set</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white dark:bg-slate-800 border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">0</div>
              <div className="text-gray-600 dark:text-gray-400">Total Orders</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white dark:bg-slate-800 border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-secondary mb-2">0</div>
              <div className="text-gray-600 dark:text-gray-400">Favorite Restaurants</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white dark:bg-slate-800 border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">$0</div>
              <div className="text-gray-600 dark:text-gray-400">Total Spent</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-slate-800 border-0">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="p-4 text-left hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                <Edit className="h-6 w-6 text-primary mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Edit Profile</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Update your information</div>
              </button>
              
              <button className="p-4 text-left hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                <MapPin className="h-6 w-6 text-primary mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Manage Addresses</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Add delivery locations</div>
              </button>
              
              <button className="p-4 text-left hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                <Phone className="h-6 w-6 text-primary mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Contact Support</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Get help with your account</div>
              </button>
              
              <button className="p-4 text-left hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                <User className="h-6 w-6 text-primary mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Privacy Settings</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Manage your privacy</div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Footer />
    </div>
  );
}