import express from 'express';
import Restaurant from '../models/Restaurant.js';
import FoodItem from '../models/FoodItem.js';
import connectDB from '../db.js';
import { demoFoodItems, demoRestaurants } from '../data/demoData.js';

const router = express.Router();

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.json(demoRestaurants);
    }

    const restaurants = await Restaurant.find({});
    const formattedRestaurants = restaurants.map(rest => ({
      ...rest.toObject(),
      id: rest._id
    }));
    res.json(formattedRestaurants);
  } catch (error) {
    res.json(demoRestaurants);
  }
});

// Get single restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      const restaurant = demoRestaurants.find((item) => item.id === req.params.id);
      if (restaurant) {
        return res.json(restaurant);
      }
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const restaurant = await Restaurant.findById(req.params.id);
    if (restaurant) {
      res.json({ ...restaurant.toObject(), id: restaurant._id });
    } else {
      res.status(404).json({ message: 'Restaurant not found' });
    }
  } catch (error) {
    const restaurant = demoRestaurants.find((item) => item.id === req.params.id);
    if (restaurant) {
      return res.json(restaurant);
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Get menu items for a restaurant
router.get('/:id/menu', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      const menuItems = demoFoodItems.filter((item) => item.restaurantId === req.params.id);
      return res.json(menuItems);
    }

    const menuItems = await FoodItem.find({ restaurantId: req.params.id });
    const formattedItems = menuItems.map(item => ({
      ...item.toObject(),
      id: item._id
    }));
    res.json(formattedItems);
  } catch (error) {
    const menuItems = demoFoodItems.filter((item) => item.restaurantId === req.params.id);
    res.json(menuItems);
  }
});

export default router;
