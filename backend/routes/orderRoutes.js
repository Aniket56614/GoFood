import express from 'express';
import Order from '../models/Order.js';
import connectDB from '../db.js';
import { createDemoOrder, getDemoOrderById } from '../data/demoData.js';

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

    const db = await connectDB();

    if (!db) {
      const savedOrder = createDemoOrder({
        customerName,
        contactNumber,
        deliveryAddress,
        items,
        totalAmount,
        paymentMethod,
        paymentStatus,
      });

      return res.status(201).json(savedOrder);
    }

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
    const fallbackOrder = createDemoOrder(req.body);
    res.status(201).json(fallbackOrder);
  }
});

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      const order = getDemoOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      return res.json(order);
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    const order = getDemoOrderById(req.params.id);
    if (order) {
      return res.json(order);
    }
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
