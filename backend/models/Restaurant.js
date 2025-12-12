import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  imageUrl: { type: String, required: true },
  rating: { type: Number, default: 0 },
  cuisine: { type: String, required: true },
  deliveryTime: { type: String, required: true },
  priceForTwo: { type: Number, required: true },
  location: { type: String, required: true }
}, { timestamps: true });

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

export default Restaurant;
