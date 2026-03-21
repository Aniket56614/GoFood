import { randomUUID } from 'node:crypto';

export const demoRestaurants = [
  {
    id: '1',
    name: 'Spice Garden',
    imageUrl:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
    rating: 4.5,
    cuisine: 'North Indian, Chinese',
    deliveryTime: '30-40 min',
    priceForTwo: 600,
    location: 'Connaught Place',
  },
  {
    id: '2',
    name: 'Pizza Paradise',
    imageUrl:
      'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800&h=600&fit=crop',
    rating: 4.3,
    cuisine: 'Italian, Fast Food',
    deliveryTime: '40-50 min',
    priceForTwo: 500,
    location: 'Hauz Khas',
  },
  {
    id: '3',
    name: 'Burger Hub',
    imageUrl:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=600&fit=crop',
    rating: 4.2,
    cuisine: 'Fast Food, American',
    deliveryTime: '25-35 min',
    priceForTwo: 350,
    location: 'Saket',
  },
  {
    id: '4',
    name: 'The Sweet Spot',
    imageUrl:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop',
    rating: 4.7,
    cuisine: 'Desserts, Bakery',
    deliveryTime: '20-30 min',
    priceForTwo: 300,
    location: 'Greater Kailash',
  },
  {
    id: '5',
    name: 'Dragon Wok',
    imageUrl:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop',
    rating: 4.4,
    cuisine: 'Chinese, Asian',
    deliveryTime: '35-45 min',
    priceForTwo: 550,
    location: 'Nehru Place',
  },
  {
    id: '6',
    name: 'Cafe Brew',
    imageUrl:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop',
    rating: 4.6,
    cuisine: 'Beverages, Cafe',
    deliveryTime: '20-30 min',
    priceForTwo: 400,
    location: 'Cyber Hub',
  },
];

export const demoFoodItems = [
  {
    id: '1',
    name: 'Butter Chicken',
    cuisine: 'Indian',
    type: 'non-veg',
    price: 320,
    rating: 4.5,
    imageUrl:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop',
    description: 'Creamy tomato-based curry with tender chicken pieces',
    restaurantId: '1',
  },
  {
    id: '2',
    name: 'Paneer Tikka Masala',
    cuisine: 'Indian',
    type: 'veg',
    price: 280,
    rating: 4.4,
    imageUrl:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop',
    description: 'Grilled cottage cheese in rich spiced tomato gravy',
    restaurantId: '1',
  },
  {
    id: '17',
    name: 'Margherita Pizza',
    cuisine: 'Italian',
    type: 'veg',
    price: 320,
    rating: 4.6,
    imageUrl:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    description: 'Classic pizza with tomato, mozzarella, and basil',
    restaurantId: '2',
  },
  {
    id: '18',
    name: 'Chicken Alfredo Pasta',
    cuisine: 'Italian',
    type: 'non-veg',
    price: 340,
    rating: 4.5,
    imageUrl:
      'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop',
    description: 'Creamy white sauce pasta with grilled chicken',
    restaurantId: '2',
  },
  {
    id: '25',
    name: 'Classic Burger',
    cuisine: 'Fast Food',
    type: 'non-veg',
    price: 180,
    rating: 4.4,
    imageUrl:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    description: 'Juicy burger with lettuce, tomato, and cheese',
    restaurantId: '3',
  },
  {
    id: '26',
    name: 'Veggie Burger',
    cuisine: 'Fast Food',
    type: 'veg',
    price: 150,
    rating: 4.1,
    imageUrl:
      'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop',
    description: 'Plant-based patty with fresh vegetables',
    restaurantId: '3',
  },
  {
    id: '33',
    name: 'Chocolate Brownie',
    cuisine: 'Desserts',
    type: 'veg',
    price: 140,
    rating: 4.6,
    imageUrl:
      'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=300&fit=crop',
    description: 'Rich chocolate brownie with ice cream',
    restaurantId: '4',
  },
  {
    id: '34',
    name: 'Tiramisu',
    cuisine: 'Desserts',
    type: 'veg',
    price: 180,
    rating: 4.5,
    imageUrl:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    description: 'Italian coffee-flavored layered dessert',
    restaurantId: '4',
  },
  {
    id: '9',
    name: 'Hakka Noodles',
    cuisine: 'Chinese',
    type: 'veg',
    price: 180,
    rating: 4.3,
    imageUrl:
      'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop',
    description: 'Stir-fried noodles with vegetables and sauces',
    restaurantId: '5',
  },
  {
    id: '10',
    name: 'Chicken Manchurian',
    cuisine: 'Chinese',
    type: 'non-veg',
    price: 260,
    rating: 4.5,
    imageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop',
    description: 'Crispy chicken balls in spicy Manchurian sauce',
    restaurantId: '5',
  },
  {
    id: '39',
    name: 'Mango Lassi',
    cuisine: 'Beverages',
    type: 'veg',
    price: 80,
    rating: 4.4,
    imageUrl:
      'https://images.unsplash.com/photo-1638441237574-f97c4ca1f53e?w=400&h=300&fit=crop',
    description: 'Sweet mango yogurt drink',
    restaurantId: '6',
  },
  {
    id: '40',
    name: 'Fresh Lime Soda',
    cuisine: 'Beverages',
    type: 'veg',
    price: 60,
    rating: 4.2,
    imageUrl:
      'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
    description: 'Refreshing lime drink with soda',
    restaurantId: '6',
  },
];

const demoOrders = [];

export const getDemoOrderById = (id) =>
  demoOrders.find((order) => order._id === id) ?? null;

export const createDemoOrder = ({
  customerName,
  contactNumber,
  deliveryAddress,
  items,
  totalAmount,
  paymentMethod,
  paymentStatus,
}) => {
  const order = {
    _id: randomUUID(),
    customerName,
    contactNumber,
    deliveryAddress,
    items,
    totalAmount,
    paymentMethod,
    paymentStatus: paymentStatus || 'Pending',
    orderStatus: 'Placed',
    createdAt: new Date().toISOString(),
  };

  demoOrders.push(order);

  return order;
};
