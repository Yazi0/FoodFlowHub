import { 
  type Category, 
  type Restaurant, 
  type MenuItem,
  type User,
  type UpsertUser,
  type CreateUser
} from "@shared/schema";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: number): Promise<Category | undefined>;
  
  // Restaurants
  getRestaurants(): Promise<Restaurant[]>;
  getFeaturedRestaurants(): Promise<Restaurant[]>;
  getRestaurantById(id: number): Promise<Restaurant | undefined>;
  getRestaurantsByCategory(categoryId: number): Promise<Restaurant[]>;
  searchRestaurants(query: string): Promise<Restaurant[]>;
  
  // Menu Items
  getMenuItemsByRestaurant(restaurantId: number): Promise<MenuItem[]>;
  getMenuItemById(id: number): Promise<MenuItem | undefined>;
  
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: CreateUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private categories: Map<number, Category>;
  private restaurants: Map<number, Restaurant>;
  private menuItems: Map<number, MenuItem>;
  private users: Map<string, User>;
  private categoryId: number;
  private restaurantId: number;
  private menuItemId: number;
  private userId: number;

  constructor() {
    this.categories = new Map();
    this.restaurants = new Map();
    this.menuItems = new Map();
    this.users = new Map();
    this.categoryId = 1;
    this.restaurantId = 1;
    this.menuItemId = 1;
    this.userId = 1;
    
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoriesData = [
      { name: "Pizza", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&h=200&fit=crop", restaurantCount: 120 },
      { name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop", restaurantCount: 85 },
      { name: "Sushi", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=200&fit=crop", restaurantCount: 42 },
      { name: "Italian", image: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=200&h=200&fit=crop", restaurantCount: 67 },
      { name: "Mexican", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=200&fit=crop", restaurantCount: 93 },
      { name: "Chinese", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop", restaurantCount: 76 },
    ];

    categoriesData.forEach(cat => {
      const category: Category = { ...cat, id: this.categoryId++ };
      this.categories.set(category.id, category);
    });

    // Seed restaurants
    const restaurantsData = [
      {
        name: "Bella Vista",
        cuisine: "Italian • Fine Dining",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop",
        rating: "4.8",
        deliveryTime: "25-40 min",
        deliveryFee: "2.99",
        description: "Authentic Italian cuisine with a modern twist",
        featured: true,
        categoryId: 4
      },
      {
        name: "Tokyo Express",
        cuisine: "Japanese • Sushi",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop",
        rating: "4.9",
        deliveryTime: "20-35 min",
        deliveryFee: "3.49",
        description: "Fresh sushi and Japanese specialties",
        featured: true,
        categoryId: 3
      },
      {
        name: "Burger Heaven",
        cuisine: "American • Burgers",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=400&fit=crop",
        rating: "4.7",
        deliveryTime: "15-30 min",
        deliveryFee: "1.99",
        description: "Gourmet burgers made with premium ingredients",
        featured: true,
        categoryId: 2
      },
      {
        name: "Spice Garden",
        cuisine: "Indian • Curry",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=400&fit=crop",
        rating: "4.6",
        deliveryTime: "30-45 min",
        deliveryFee: "2.49",
        description: "Authentic Indian flavors and aromatic spices",
        featured: false,
        categoryId: 1
      },
      {
        name: "Taco Fiesta",
        cuisine: "Mexican • Tacos",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=400&fit=crop",
        rating: "4.5",
        deliveryTime: "20-35 min",
        deliveryFee: "2.99",
        description: "Fresh Mexican food with bold flavors",
        featured: false,
        categoryId: 5
      },
      {
        name: "Dragon Palace",
        cuisine: "Chinese • Dim Sum",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=400&fit=crop",
        rating: "4.4",
        deliveryTime: "25-40 min",
        deliveryFee: "3.99",
        description: "Traditional Chinese cuisine and dim sum",
        featured: false,
        categoryId: 6
      }
    ];

    restaurantsData.forEach(rest => {
      const restaurant: Restaurant = { ...rest, id: this.restaurantId++ };
      this.restaurants.set(restaurant.id, restaurant);
    });

    // Seed menu items
    const menuItemsData = [
      // Bella Vista menu items
      { restaurantId: 1, name: "Margherita Pizza", description: "Fresh tomatoes, mozzarella, and basil", price: "18.99", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&h=300&fit=crop", category: "Pizza", available: true },
      { restaurantId: 1, name: "Chicken Alfredo", description: "Creamy pasta with grilled chicken", price: "22.99", image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300&h=300&fit=crop", category: "Pasta", available: true },
      { restaurantId: 1, name: "Caesar Salad", description: "Crispy romaine with parmesan and croutons", price: "14.99", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=300&fit=crop", category: "Salads", available: true },
      
      // Tokyo Express menu items
      { restaurantId: 2, name: "Salmon Roll", description: "Fresh salmon with avocado and cucumber", price: "12.99", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=300&fit=crop", category: "Sushi", available: true },
      { restaurantId: 2, name: "Chicken Teriyaki", description: "Grilled chicken with teriyaki sauce and rice", price: "16.99", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=300&fit=crop", category: "Main Dishes", available: true },
      { restaurantId: 2, name: "Miso Soup", description: "Traditional Japanese soup with tofu", price: "6.99", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=300&fit=crop", category: "Appetizers", available: true },
      
      // Burger Heaven menu items
      { restaurantId: 3, name: "Classic Cheeseburger", description: "Beef patty with cheese, lettuce, tomato", price: "13.99", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop", category: "Burgers", available: true },
      { restaurantId: 3, name: "BBQ Bacon Burger", description: "BBQ sauce, bacon, onion rings", price: "16.99", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=300&fit=crop", category: "Burgers", available: true },
      { restaurantId: 3, name: "Sweet Potato Fries", description: "Crispy sweet potato fries with garlic aioli", price: "8.99", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&h=300&fit=crop", category: "Sides", available: true },
    ];

    menuItemsData.forEach(item => {
      const menuItem: MenuItem = { ...item, id: this.menuItemId++ };
      this.menuItems.set(menuItem.id, menuItem);
    });
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryById(id: number): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getRestaurants(): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values());
  }

  async getFeaturedRestaurants(): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values()).filter(r => r.featured);
  }

  async getRestaurantById(id: number): Promise<Restaurant | undefined> {
    return this.restaurants.get(id);
  }

  async getRestaurantsByCategory(categoryId: number): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values()).filter(r => r.categoryId === categoryId);
  }

  async searchRestaurants(query: string): Promise<Restaurant[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.restaurants.values()).filter(r => 
      r.name.toLowerCase().includes(lowercaseQuery) ||
      r.cuisine.toLowerCase().includes(lowercaseQuery)
    );
  }

  async getMenuItemsByRestaurant(restaurantId: number): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.restaurantId === restaurantId);
  }

  async getMenuItemById(id: number): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(userData: CreateUser): Promise<User> {
    const userId = this.userId++;
    const user: User = {
      id: userId.toString(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id);
    if (existingUser) {
      const updatedUser: User = {
        ...existingUser,
        ...userData,
        updatedAt: new Date(),
      };
      this.users.set(userData.id, updatedUser);
      return updatedUser;
    } else {
      const newUser: User = {
        ...userData,
        username: userData.email || `user_${userData.id}`,
        password: '', // Empty password for OAuth users
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.users.set(userData.id, newUser);
      return newUser;
    }
  }
}

export const storage = new MemStorage();
