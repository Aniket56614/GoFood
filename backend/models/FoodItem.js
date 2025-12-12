import mongoose from 'mongoose';

const foodItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, required: true },
  type: { type: String, enum: ['veg', 'non-veg'], required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true }
}, { timestamps: true });

const FoodItem = mongoose.model('FoodItem', foodItemSchema);

export default FoodItem;
