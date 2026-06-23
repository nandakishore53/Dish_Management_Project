require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Dish = require('../models/Dish');

const sampleDishes = [
  { dishId: 1, dishName: 'Pizza', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070', description: 'Classic Margherita with fresh mozzarella', category: 'Italian', price: 12.99, isPublished: true },
  { dishId: 2, dishName: 'Burger', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899', description: 'Juicy beef patty with cheese and lettuce', category: 'American', price: 8.99, isPublished: true },
  { dishId: 3, dishName: 'Pasta', imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=2070', description: 'Creamy Alfredo with chicken and parmesan', category: 'Italian', price: 14.50, isPublished: true },
  { dishId: 4, dishName: 'Biryani', imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=1974', description: 'Authentic Hyderabadi chicken biryani', category: 'Indian', price: 11.99, isPublished: true },
  { dishId: 5, dishName: 'Paneer Butter Masala', imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=1974', description: 'Rich tomato gravy with cottage cheese', category: 'Indian', price: 10.99, isPublished: true },
  { dishId: 6, dishName: 'Fried Rice', imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=1925', description: 'Wok-tossed rice with vegetables', category: 'Chinese', price: 9.50, isPublished: false },
  { dishId: 7, dishName: 'Noodles', imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1992', description: 'Spicy Hakka noodles with soy sauce', category: 'Chinese', price: 8.50, isPublished: true },
  { dishId: 8, dishName: 'Ice Cream', imageUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=1974', description: 'Vanilla ice cream with chocolate syrup', category: 'Dessert', price: 5.99, isPublished: true }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dish_dashboard');
    console.log('MongoDB Connected for Seeding');

    // Clear existing data
    await Admin.deleteMany({});
    await Dish.deleteMany({});
    console.log('Existing DB cleared');

    // Create Admin
    await Admin.create({
      email: 'admin@test.com',
      password: 'admin123'
    });
    console.log('Admin user created');

    // Create Dishes
    await Dish.insertMany(sampleDishes);
    console.log('Sample dishes inserted');

    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
