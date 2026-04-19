import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  deliveryAddress: { type: String, required: true },
  items: [{
    foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' },
    name: String,
    price: Number,
    quantity: Number,
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    imageUrl: String,
    type: { type: String, enum: ['veg', 'non-veg'] },
  }],
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['Card', 'UPI', 'COD'], required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
  orderStatus: { type: String, enum: ['Placed', 'Preparing', 'Out for Delivery', 'Delivered'], default: 'Placed' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);
