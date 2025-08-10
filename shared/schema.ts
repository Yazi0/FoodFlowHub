import { z } from "zod";

// Type definitions for in-memory storage
export interface Category {
  id: number;
  name: string;
  image: string;
  restaurantCount: number;
}

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  image: string;
  rating: string;
  deliveryTime: string;
  deliveryFee: string;
  description?: string;
  featured?: boolean;
  categoryId?: number;
}

export interface MenuItem {
  id: number;
  restaurantId: number;
  name: string;
  description?: string;
  price: string;
  image?: string;
  category: string;
  available?: boolean;
}

// User types for authentication
export interface User {
  id: string;
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateUser {
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  password: string;
}

export interface UpsertUser {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
}
