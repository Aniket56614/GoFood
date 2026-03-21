import express from 'express';
import FoodItem from '../models/FoodItem.js';
import connectDB from '../db.js';
import { demoFoodItems } from '../data/demoData.js';

const router = express.Router();

// Get all food items
router.get('/', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.json(demoFoodItems);
    }

    const foodItems = await FoodItem.find({});
    const formattedItems = foodItems.map(item => ({
      ...item.toObject(),
      id: item._id
    }));
    res.json(formattedItems);
  } catch (error) {
    res.json(demoFoodItems);
  }
});

// Get single food item by ID
router.get('/:id', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      const foodItem = demoFoodItems.find((item) => item.id === req.params.id);
      if (foodItem) {
        return res.json(foodItem);
      }
      return res.status(404).json({ message: 'Food item not found' });
    }

    const foodItem = await FoodItem.findById(req.params.id);
    if (foodItem) {
      res.json({ ...foodItem.toObject(), id: foodItem._id });
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    const foodItem = demoFoodItems.find((item) => item.id === req.params.id);
    if (foodItem) {
      return res.json(foodItem);
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

export default router;
