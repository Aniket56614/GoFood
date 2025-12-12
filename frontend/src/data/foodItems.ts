// Mock food data with 40+ items
export interface FoodItem {
  id: number | string;
  name: string;
  cuisine: string;
  type: "veg" | "non-veg";
  price: number;
  rating: number;
  imageUrl: string;
  description: string;
  restaurantId?: string;
}

export const foodItems: FoodItem[] = [
  // Indian Cuisine
  {
    id: 1,
    name: "Butter Chicken",
    cuisine: "Indian",
    type: "non-veg",
    price: 320,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
    description: "Creamy tomato-based curry with tender chicken pieces"
  },
  {
    id: 2,
    name: "Paneer Tikka Masala",
    cuisine: "Indian",
    type: "veg",
    price: 280,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop",
    description: "Grilled cottage cheese in rich spiced tomato gravy"
  },
  {
    id: 3,
    name: "Biryani",
    cuisine: "Indian",
    type: "non-veg",
    price: 350,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
    description: "Aromatic basmati rice with spiced chicken and herbs"
  },
  {
    id: 4,
    name: "Dal Makhani",
    cuisine: "Indian",
    type: "veg",
    price: 220,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    description: "Creamy black lentils slow-cooked with butter"
  },
  {
    id: 5,
    name: "Tandoori Chicken",
    cuisine: "Indian",
    type: "non-veg",
    price: 380,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop",
    description: "Marinated chicken grilled in traditional clay oven"
  },
  {
    id: 6,
    name: "Palak Paneer",
    cuisine: "Indian",
    type: "veg",
    price: 260,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    description: "Cottage cheese cubes in creamy spinach curry"
  },
  {
    id: 7,
    name: "Malai Kofta",
    cuisine: "Indian",
    type: "veg",
    price: 290,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&h=300&fit=crop",
    description: "Fried cheese balls in rich creamy gravy"
  },
  {
    id: 8,
    name: "Fish Curry",
    cuisine: "Indian",
    type: "non-veg",
    price: 340,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1580959455165-c6f5b9c87f24?w=400&h=300&fit=crop",
    description: "Fresh fish cooked in tangy coconut curry"
  },

  // Chinese Cuisine
  {
    id: 9,
    name: "Hakka Noodles",
    cuisine: "Chinese",
    type: "veg",
    price: 180,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop",
    description: "Stir-fried noodles with vegetables and sauces"
  },
  {
    id: 10,
    name: "Chicken Manchurian",
    cuisine: "Chinese",
    type: "non-veg",
    price: 260,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
    description: "Crispy chicken balls in spicy Manchurian sauce"
  },
  {
    id: 11,
    name: "Veg Fried Rice",
    cuisine: "Chinese",
    type: "veg",
    price: 160,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    description: "Stir-fried rice with mixed vegetables"
  },
  {
    id: 12,
    name: "Chilli Chicken",
    cuisine: "Chinese",
    type: "non-veg",
    price: 280,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop",
    description: "Spicy chicken tossed with bell peppers and onions"
  },
  {
    id: 13,
    name: "Spring Rolls",
    cuisine: "Chinese",
    type: "veg",
    price: 140,
    rating: 4.1,
    imageUrl: "https://images.unsplash.com/photo-1624883135718-ae2ba6623a2d?w=400&h=300&fit=crop",
    description: "Crispy rolls filled with vegetables"
  },
  {
    id: 14,
    name: "Kung Pao Chicken",
    cuisine: "Chinese",
    type: "non-veg",
    price: 300,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&h=300&fit=crop",
    description: "Spicy chicken with peanuts and vegetables"
  },
  {
    id: 15,
    name: "Veg Momos",
    cuisine: "Chinese",
    type: "veg",
    price: 120,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop",
    description: "Steamed dumplings filled with vegetables"
  },
  {
    id: 16,
    name: "Sweet & Sour Chicken",
    cuisine: "Chinese",
    type: "non-veg",
    price: 290,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=400&h=300&fit=crop",
    description: "Crispy chicken in tangy sweet sauce"
  },

  // Italian Cuisine
  {
    id: 17,
    name: "Margherita Pizza",
    cuisine: "Italian",
    type: "veg",
    price: 320,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    description: "Classic pizza with tomato, mozzarella, and basil"
  },
  {
    id: 18,
    name: "Chicken Alfredo Pasta",
    cuisine: "Italian",
    type: "non-veg",
    price: 340,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop",
    description: "Creamy white sauce pasta with grilled chicken"
  },
  {
    id: 19,
    name: "Penne Arrabbiata",
    cuisine: "Italian",
    type: "veg",
    price: 280,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
    description: "Spicy tomato sauce pasta with garlic"
  },
  {
    id: 20,
    name: "Pepperoni Pizza",
    cuisine: "Italian",
    type: "non-veg",
    price: 380,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
    description: "Pizza topped with spicy pepperoni slices"
  },
  {
    id: 21,
    name: "Lasagna",
    cuisine: "Italian",
    type: "veg",
    price: 360,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1619895092538-128341789043?w=400&h=300&fit=crop",
    description: "Layered pasta with cheese and tomato sauce"
  },
  {
    id: 22,
    name: "Carbonara",
    cuisine: "Italian",
    type: "non-veg",
    price: 320,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
    description: "Creamy pasta with bacon and parmesan"
  },
  {
    id: 23,
    name: "Garlic Bread",
    cuisine: "Italian",
    type: "veg",
    price: 120,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400&h=300&fit=crop",
    description: "Toasted bread with garlic butter and herbs"
  },
  {
    id: 24,
    name: "Chicken Pizza",
    cuisine: "Italian",
    type: "non-veg",
    price: 360,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    description: "Pizza topped with grilled chicken and cheese"
  },

  // Fast Food
  {
    id: 25,
    name: "Classic Burger",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 180,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    description: "Juicy beef patty with lettuce, tomato, and cheese"
  },
  {
    id: 26,
    name: "Veggie Burger",
    cuisine: "Fast Food",
    type: "veg",
    price: 150,
    rating: 4.1,
    imageUrl: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop",
    description: "Plant-based patty with fresh vegetables"
  },
  {
    id: 27,
    name: "Chicken Wings",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 240,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop",
    description: "Crispy fried chicken wings with spicy sauce"
  },
  {
    id: 28,
    name: "French Fries",
    cuisine: "Fast Food",
    type: "veg",
    price: 100,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop",
    description: "Crispy golden fries with seasoning"
  },
  {
    id: 29,
    name: "Chicken Sandwich",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 160,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1619894991209-e45a0b3a6c9a?w=400&h=300&fit=crop",
    description: "Grilled chicken with mayo and vegetables"
  },
  {
    id: 30,
    name: "Onion Rings",
    cuisine: "Fast Food",
    type: "veg",
    price: 120,
    rating: 4.0,
    imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop",
    description: "Crispy battered onion rings"
  },
  {
    id: 31,
    name: "Grilled Chicken Burger",
    cuisine: "Fast Food",
    type: "non-veg",
    price: 200,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
    description: "Healthy grilled chicken with fresh veggies"
  },
  {
    id: 32,
    name: "Nachos",
    cuisine: "Fast Food",
    type: "veg",
    price: 180,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop",
    description: "Tortilla chips with cheese and salsa"
  },

  // Desserts
  {
    id: 33,
    name: "Chocolate Brownie",
    cuisine: "Desserts",
    type: "veg",
    price: 140,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=300&fit=crop",
    description: "Rich chocolate brownie with ice cream"
  },
  {
    id: 34,
    name: "Tiramisu",
    cuisine: "Desserts",
    type: "veg",
    price: 180,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    description: "Italian coffee-flavored layered dessert"
  },
  {
    id: 35,
    name: "Gulab Jamun",
    cuisine: "Desserts",
    type: "veg",
    price: 100,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1589119908995-c6b8b45f7948?w=400&h=300&fit=crop",
    description: "Sweet milk solid dumplings in sugar syrup"
  },
  {
    id: 36,
    name: "Cheesecake",
    cuisine: "Desserts",
    type: "veg",
    price: 200,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1533134442586-af7ce514d04b?w=400&h=300&fit=crop",
    description: "Creamy cheese dessert with berry topping"
  },
  {
    id: 37,
    name: "Ice Cream Sundae",
    cuisine: "Desserts",
    type: "veg",
    price: 160,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    description: "Vanilla ice cream with chocolate sauce and nuts"
  },
  {
    id: 38,
    name: "Rasmalai",
    cuisine: "Desserts",
    type: "veg",
    price: 120,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400&h=300&fit=crop",
    description: "Soft cheese patties in sweet milk"
  },

  // Beverages
  {
    id: 39,
    name: "Mango Lassi",
    cuisine: "Beverages",
    type: "veg",
    price: 80,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1638441237574-f97c4ca1f53e?w=400&h=300&fit=crop",
    description: "Sweet mango yogurt drink"
  },
  {
    id: 40,
    name: "Fresh Lime Soda",
    cuisine: "Beverages",
    type: "veg",
    price: 60,
    rating: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop",
    description: "Refreshing lime drink with soda"
  },
  {
    id: 41,
    name: "Cold Coffee",
    cuisine: "Beverages",
    type: "veg",
    price: 100,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop",
    description: "Chilled coffee with milk and ice cream"
  },
  {
    id: 42,
    name: "Masala Chai",
    cuisine: "Beverages",
    type: "veg",
    price: 40,
    rating: 4.3,
    imageUrl: "https://images.unsplash.com/photo-1597318130621-4e22e3b91d83?w=400&h=300&fit=crop",
    description: "Spiced Indian tea with milk"
  },
  {
    id: 43,
    name: "Watermelon Juice",
    cuisine: "Beverages",
    type: "veg",
    price: 70,
    rating: 4.1,
    imageUrl: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=300&fit=crop",
    description: "Fresh watermelon juice"
  },
  {
    id: 44,
    name: "Cappuccino",
    cuisine: "Beverages",
    type: "veg",
    price: 90,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
    description: "Espresso with steamed milk foam"
  },
];
