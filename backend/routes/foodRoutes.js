import express from 'express';
import FoodItem from '../models/FoodItem.js';

const router = express.Router();

// Get all food items
router.get('/', async (req, res) => {
  try {
    const foodItems = await FoodItem.find({});
    const formattedItems = foodItems.map(item => ({
      ...item.toObject(),
      id: item._id
    }));
    res.json(formattedItems);
  } catch (error) {
    res.status(400).json({ message: 'Server Error', error: error.message });
  }
});

// Get single food item by ID
router.get('/:id', async (req, res) => {
  try {
    const foodItem = await FoodItem.findById(req.params.id);
    if (foodItem) {
      res.json({ ...foodItem.toObject(), id: foodItem._id });
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

export default router;
