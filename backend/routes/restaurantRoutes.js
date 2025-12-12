import express from 'express';
import Restaurant from '../models/Restaurant.js';
import FoodItem from '../models/FoodItem.js';

const router = express.Router();

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({});
    const formattedRestaurants = restaurants.map(rest => ({
      ...rest.toObject(),
      id: rest._id
    }));
    res.json(formattedRestaurants);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Get single restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (restaurant) {
      res.json({ ...restaurant.toObject(), id: restaurant._id });
    } else {
      res.status(404).json({ message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// Get menu items for a restaurant
router.get('/:id/menu', async (req, res) => {
  try {
    const menuItems = await FoodItem.find({ restaurantId: req.params.id });
    const formattedItems = menuItems.map(item => ({
      ...item.toObject(),
      id: item._id
    }));
    res.json(formattedItems);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

export default router;
