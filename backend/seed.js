import mongoose from 'mongoose';
import dotenv from 'dotenv';
import FoodItem from './models/FoodItem.js';
import Restaurant from './models/Restaurant.js';

dotenv.config();

const restaurants = [
  {
    id: 1,
    name: "Spice Garden",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    rating: 4.5,
    cuisine: "North Indian, Chinese",
    deliveryTime: "30-40 min",
    priceForTwo: 600,
    location: "Connaught Place"
  },
  {
    id: 2,
    name: "Pizza Paradise",
    imageUrl: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800&h=600&fit=crop",
    rating: 4.3,
    cuisine: "Italian, Fast Food",
    deliveryTime: "40-50 min",
    priceForTwo: 500,
    location: "Hauz Khas"
  },
  {
    id: 3,
    name: "Burger Hub",
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=600&fit=crop",
    rating: 4.2,
    cuisine: "Fast Food, American",
    deliveryTime: "25-35 min",
    priceForTwo: 350,
    location: "Saket"
  },
  {
    id: 4,
    name: "The Sweet Spot",
    imageUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop",
    rating: 4.7,
    cuisine: "Desserts, Bakery",
    deliveryTime: "20-30 min",
    priceForTwo: 300,
    location: "Greater Kailash"
  },
  {
    id: 5,
    name: "Dragon Wok",
    imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop",
    rating: 4.4,
    cuisine: "Chinese, Asian",
    deliveryTime: "35-45 min",
    priceForTwo: 550,
    location: "Nehru Place"
  },
  {
    id: 6,
    name: "Cafe Brew",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop",
    rating: 4.6,
    cuisine: "Beverages, Cafe",
    deliveryTime: "20-30 min",
    priceForTwo: 400,
    location: "Cyber Hub"
  }
];

const foodItems = [
  // Spice Garden (Indian) - ID 1
  {
    id: 1,
    name: "Butter Chicken",
    cuisine: "Indian",
    type: "non-veg",
    price: 320,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
    description: "Creamy tomato-based curry with tender chicken pieces",
    restaurantId: 1
  },
  {
    id: 2,
    name: "Paneer Tikka Masala",
    cuisine: "Indian",
    type: "veg",
    price: 280,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop",
    description: "Grilled cottage cheese in rich spiced tomato gravy",
    restaurantId: 1
  },
  {
    id: 3,
    name: "Biryani",
    cuisine: "Indian",
    type: "non-veg",
    price: 350,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
    description: "Aromatic basmati rice with spiced chicken and herbs",
    restaurantId: 1
  },
  {
    id: 4,
    name: "Dal Makhani",
    cuisine: "Indian",
    type: "veg",
    price: 220,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    description: "Creamy black lentils slow-cooked with butter",
    restaurantId: 1
  },
  {
    id: 5,
    name: "Tandoori Chicken",
    cuisine: "Indian",
    type: "non-veg",
    price: 380,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop",
    description: "Marinated chicken grilled in traditional clay oven",
    restaurantId: 1
  },
  {
    id: 6,
    name: "Palak Paneer",
    cuisine: "Indian",
    type: "veg",
    price: 260,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    description: "Cottage cheese cubes in creamy spinach curry",
    restaurantId: 1
  },
  {
    id: 7,
    name: "Malai Kofta",
    cuisine: "Indian",
    type: "veg",
    price: 290,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&h=300&fit=crop",
    description: "Fried cheese balls in rich creamy gravy",
    restaurantId: 1
  },
  {
    id: 8,
    name: "Fish Curry",
    cuisine: "Indian",
    type: "non-veg",
    price: 340,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1580959455165-c6f5b9c87f24?w=400&h=300&fit=crop",
    description: "Fresh fish cooked in tangy coconut curry",
    restaurantId: 1
  },

  // Dragon Wok (Chinese) - ID 5
  {
    id: 9,
    name: "Hakka Noodles",
    cuisine: "Chinese",
    type: "veg",
    price: 180,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop",
    description: "Stir-fried noodles with vegetables and sauces",
    restaurantId: 5
  },
  {
    id: 10,
    name: "Chicken Manchurian",
    cuisine: "Chinese",
    type: "non-veg",
    price: 260,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
    description: "Crispy chicken balls in spicy Manchurian sauce",
    restaurantId: 5
  },
  {
    id: 11,
    name: "Veg Fried Rice",
    cuisine: "Chinese",
    type: "veg",
    price: 160,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    description: "Stir-fried rice with mixed vegetables",
    restaurantId: 5
  },
  {
    id: 12,
    name: "Chilli Chicken",
    cuisine: "Chinese",
    type: "non-veg",
    price: 280,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop",
    description: "Spicy chicken tossed with bell peppers and onions",
    restaurantId: 5
  },
  {
    id: 13,
    name: "Spring Rolls",
    cuisine: "Chinese",
    type: "veg",
    price: 140,
    rating: 4.1,
    imageUrl: "https://images.unsplash.com/photo-1624883135718-ae2ba6623a2d?w=400&h=300&fit=crop",
    description: "Crispy rolls filled with vegetables",
    restaurantId: 5
  },
  {
    id: 14,
    name: "Kung Pao Chicken",
    cuisine: "Chinese",
    type: "non-veg",
    price: 300,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&h=300&fit=crop",
    description: "Spicy chicken with peanuts and vegetables",
    restaurantId: 5
  },
  {
    id: 15,
    name: "Veg Momos",
    cuisine: "Chinese",
    type: "veg",
    price: 120,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop",
    description: "Steamed dumplings filled with vegetables",
    restaurantId: 5
  },
  {
    id: 16,
    name: "Sweet & Sour Chicken",
    cuisine: "Chinese",
    type: "non-veg",
    price: 290,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=400&h=300&fit=crop",
    description: "Crispy chicken in tangy sweet sauce",
    restaurantId: 5
  },

  // Pizza Paradise (Italian) - ID 2
  {
    id: 17,
    name: "Margherita Pizza",
    cuisine: "Italian",
    type: "veg",
    price: 320,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    description: "Classic pizza with tomato, mozzarella, and basil",
    restaurantId: 2
  },
  {
    id: 18,
    name: "Chicken Alfredo Pasta",
    cuisine: "Italian",
    type: "non-veg",
    price: 340,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop",
    description: "Creamy white sauce pasta with grilled chicken",
    restaurantId: 2
  },
  {
    id: 19,
    name: "Penne Arrabbiata",
    cuisine: "Italian",
    type: "veg",
    price: 280,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
    description: "Spicy tomato sauce pasta with garlic",
    restaurantId: 2
  },
  {
    id: 20,
    name: "Pepperoni Pizza",
    cuisine: "Italian",
    type: "non-veg",
    price: 380,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
    description: "Pizza topped with spicy pepperoni slices",
    restaurantId: 2
  },
  {
    id: 21,
    name: "Lasagna",
    cuisine: "Italian",
    type: "veg",
    price: 360,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1619895092538-128341789043?w=400&h=300&fit=crop",
    description: "Layered pasta with cheese and tomato sauce",
    restaurantId: 2
  },
  {
    id: 22,
    name: "Carbonara",
    cuisine: "Italian",
    type: "non-veg",
    price: 320,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
    description: "Creamy pasta with bacon and parmesan",
    restaurantId: 2
  },
  {
    id: 23,
    name: "Garlic Bread",
    cuisine: "Italian",
    type: "veg",
    price: 120,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400&h=300&fit=crop",
    description: "Toasted bread with garlic butter and herbs",
    restaurantId: 2
  },
  {
    id: 24,
    name: "Chicken Pizza",
    cuisine: "Italian",
    type: "non-veg",
    price: 360,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    description: "Pizza topped with grilled chicken and cheese",
    restaurantId: 2
  },

  // Burger Hub (Fast Food) - ID 3
  {
    id: 25,
    name: "Classic Burger",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 180,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    description: "Juicy beef patty with lettuce, tomato, and cheese",
    restaurantId: 3
  },
  {
    id: 26,
    name: "Veggie Burger",
    cuisine: "Fast Food",
    type: "veg",
    price: 150,
    rating: 4.1,
    imageUrl: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop",
    description: "Plant-based patty with fresh vegetables",
    restaurantId: 3
  },
  {
    id: 27,
    name: "Chicken Wings",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 240,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop",
    description: "Crispy fried chicken wings with spicy sauce",
    restaurantId: 3
  },
  {
    id: 28,
    name: "French Fries",
    cuisine: "Fast Food",
    type: "veg",
    price: 100,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop",
    description: "Crispy golden fries with seasoning",
    restaurantId: 3
  },
  {
    id: 29,
    name: "Chicken Sandwich",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 160,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1619894991209-e45a0b3a6c9a?w=400&h=300&fit=crop",
    description: "Grilled chicken with mayo and vegetables",
    restaurantId: 3
  },
  {
    id: 30,
    name: "Onion Rings",
    cuisine: "Fast Food",
    type: "veg",
    price: 120,
    rating: 4.0,
    imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop",
    description: "Crispy battered onion rings",
    restaurantId: 3
  },
  {
    id: 31,
    name: "Grilled Chicken Burger",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 200,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
    description: "Healthy grilled chicken with fresh veggies",
    restaurantId: 3
  },
  {
    id: 32,
    name: "Nachos",
    cuisine: "Fast Food",
    type: "veg",
    price: 180,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop",
    description: "Tortilla chips with cheese and salsa",
    restaurantId: 3
  },

  // The Sweet Spot (Desserts) - ID 4
  {
    id: 33,
    name: "Chocolate Brownie",
    cuisine: "Desserts",
    type: "veg",
    price: 140,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=300&fit=crop",
    description: "Rich chocolate brownie with ice cream",
    restaurantId: 4
  },
  {
    id: 34,
    name: "Tiramisu",
    cuisine: "Desserts",
    type: "veg",
    price: 180,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    description: "Italian coffee-flavored layered dessert",
    restaurantId: 4
  },
  {
    id: 35,
    name: "Gulab Jamun",
    cuisine: "Desserts",
    type: "veg",
    price: 100,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1589119908995-c6b8b45f7948?w=400&h=300&fit=crop",
    description: "Sweet milk solid dumplings in sugar syrup",
    restaurantId: 4
  },
  {
    id: 36,
    name: "Cheesecake",
    cuisine: "Desserts",
    type: "veg",
    price: 200,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1533134442586-af7ce514d04b?w=400&h=300&fit=crop",
    description: "Creamy cheese dessert with berry topping",
    restaurantId: 4
  },
  {
    id: 37,
    name: "Ice Cream Sundae",
    cuisine: "Desserts",
    type: "veg",
    price: 160,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    description: "Vanilla ice cream with chocolate sauce and nuts",
    restaurantId: 4
  },
  {
    id: 38,
    name: "Rasmalai",
    cuisine: "Desserts",
    type: "veg",
    price: 120,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400&h=300&fit=crop",
    description: "Soft cheese patties in sweet milk",
    restaurantId: 4
  },

  // Cafe Brew (Beverages) - ID 6
  {
    id: 39,
    name: "Mango Lassi",
    cuisine: "Beverages",
    type: "veg",
    price: 80,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1638441237574-f97c4ca1f53e?w=400&h=300&fit=crop",
    description: "Sweet mango yogurt drink",
    restaurantId: 6
  },
  {
    id: 40,
    name: "Fresh Lime Soda",
    cuisine: "Beverages",
    type: "veg",
    price: 60,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop",
    description: "Refreshing lime drink with soda",
    restaurantId: 6
  },
  {
    id: 41,
    name: "Cold Coffee",
    cuisine: "Beverages",
    type: "veg",
    price: 100,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop",
    description: "Chilled coffee with milk and ice cream",
    restaurantId: 6
  },
  {
    id: 42,
    name: "Masala Chai",
    cuisine: "Beverages",
    type: "veg",
    price: 40,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1597318130621-4e22e3b91d83?w=400&h=300&fit=crop",
    description: "Spiced Indian tea with milk",
    restaurantId: 6
  },
  {
    id: 43,
    name: "Watermelon Juice",
    cuisine: "Beverages",
    type: "veg",
    price: 70,
    rating: 4.1,
    imageUrl: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=300&fit=crop",
    description: "Fresh watermelon juice",
    restaurantId: 6
  },
  {
    id: 44,
    name: "Cappuccino",
    cuisine: "Beverages",
    type: "veg",
    price: 90,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
    description: "Espresso with steamed milk foam",
    restaurantId: 6
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gofood');
    console.log('MongoDB Connected');

    // Drop collections to remove old indexes (like the unique 'id' index)
    try {
      await mongoose.connection.db.dropCollection('restaurants');
      await mongoose.connection.db.dropCollection('fooditems');
    } catch (error) {
      // Ignore error if collections don't exist
    }
    console.log('Cleared existing data and indexes');

    // Map to store old ID -> new ObjectId
    const restaurantMap = new Map();

    // Insert restaurants and capture their new _ids
    for (const r of restaurants) {
      const { id, ...restData } = r;
      const newRest = await Restaurant.create(restData);
      restaurantMap.set(id, newRest._id);
    }
    console.log('Restaurants seeded successfully');

    // Prepare food items with new restaurant ObjectIds
    const foodItemsToInsert = foodItems.map(item => {
      const { id, restaurantId, ...itemData } = item;
      return {
        ...itemData,
        restaurantId: restaurantMap.get(restaurantId)
      };
    });

    await FoodItem.insertMany(foodItemsToInsert);
    console.log('Food items seeded successfully');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
