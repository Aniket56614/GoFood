import express from 'express';
import Order from '../models/Order.js';
import connectDB from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

const formatOrder = (order) => ({
  ...order.toObject(),
  id: order._id.toString(),
});

router.get('/my-orders', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders.map(formatOrder));
  } catch (error) {
    res.status(500).json({ message: 'Unable to load your orders right now.' });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const {
      customerName,
      contactNumber,
      deliveryAddress,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus,
    } = req.body;

    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    if (!customerName || !contactNumber || !deliveryAddress || !Array.isArray(items) || !items.length) {
      return res.status(400).json({ message: 'Please provide complete order details.' });
    }

    const newOrder = new Order({
      user: req.user._id,
      customerName,
      contactNumber,
      deliveryAddress,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentStatus || 'Pending',
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(formatOrder(savedOrder));
  } catch (error) {
    res.status(500).json({ message: 'Failed to place your order. Please try again.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(formatOrder(order));
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
