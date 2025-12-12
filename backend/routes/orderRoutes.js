import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// Create a new order
router.post('/', async (req, res) => {
  try {
    const {
      customerName,
      contactNumber,
      deliveryAddress,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus
    } = req.body;

    const newOrder = new Order({
      customerName,
      contactNumber,
      deliveryAddress,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentStatus || 'Pending'
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Server error processing order', error: error.message });
  }
});

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
