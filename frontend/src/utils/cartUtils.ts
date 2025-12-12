// Utility functions for cart management using localStorage

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  type: "veg" | "non-veg";
  restaurantId?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  deliveryAddress: string;
  contactNumber: string;
  customerName: string;
  orderDate: string;
  estimatedDelivery: string;
}

// Cart operations - stores cart items in localStorage as JSON array
export const getCart = (): CartItem[] => {
  const cart = localStorage.getItem("gofood_cart");
  if (!cart) return [];

  try {
    const parsedCart = JSON.parse(cart) as unknown;

    const isValidObjectId = (value: unknown): value is string => {
      return typeof value === "string" && /^[0-9a-fA-F]{24}$/.test(value);
    };

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    type StoredCartShape = { id?: unknown; restaurantId?: unknown };

    const hasInvalidItems = parsedCart.some((item): boolean => {
      if (!item || typeof item !== "object") {
        return true;
      }

      const { id, restaurantId } = item as StoredCartShape;
      return !isValidObjectId(id) || (restaurantId && !isValidObjectId(restaurantId));
    });
    
    if (hasInvalidItems) {
      console.log("Clearing invalid/legacy cart items...");
      localStorage.removeItem("gofood_cart");
      window.dispatchEvent(new Event('cart-updated'));
      return [];
    }
    return parsedCart as CartItem[];
  } catch (e) {
    return [];
  }
};

export const saveCart = (cart: CartItem[]) => {
  localStorage.setItem("gofood_cart", JSON.stringify(cart));
  window.dispatchEvent(new Event('cart-updated'));
};

export const addToCart = (item: Omit<CartItem, "quantity">) => {
  const cart = getCart();
  const existingItem = cart.find((cartItem) => cartItem.id === item.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart(cart);
};

export const removeFromCart = (itemId: string) => {
  const cart = getCart();
  const updatedCart = cart.filter((item) => item.id !== itemId);
  saveCart(updatedCart);
};

export const updateQuantity = (itemId: string, quantity: number) => {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === itemId);

  if (item) {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
  }
};

export const clearCart = () => {
  localStorage.removeItem("gofood_cart");
  window.dispatchEvent(new Event('cart-updated'));
};

export const getCartCount = (): number => {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
};

export const calculateSubtotal = (cart: CartItem[]): number => {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

export const calculateTax = (subtotal: number): number => {
  return subtotal * 0.05; // 5% tax
};

export const calculateTotal = (subtotal: number, tax: number): number => {
  return subtotal + tax;
};

// Order history operations - stores orders in localStorage as JSON array
export const getOrders = (): Order[] => {
  const orders = localStorage.getItem("gofood_orders");
  return orders ? JSON.parse(orders) : [];
};

export const saveOrder = (order: Omit<Order, "id" | "orderDate" | "estimatedDelivery">) => {
  const orders = getOrders();
  const newOrder: Order = {
    ...order,
    id: `ORD${Date.now()}`,
    orderDate: new Date().toLocaleString(),
    estimatedDelivery: getEstimatedDeliveryTime(),
  };
  orders.unshift(newOrder); // Add to beginning of array
  localStorage.setItem("gofood_orders", JSON.stringify(orders));
  return newOrder;
};

const getEstimatedDeliveryTime = (): string => {
  const now = new Date();
  const deliveryTime = new Date(now.getTime() + (35 * 60000)); // Add 35 minutes
  return deliveryTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
};

// User authentication (dummy - just checks if logged in flag exists)
export const isLoggedIn = (): boolean => {
  return localStorage.getItem("gofood_user") !== null;
};

export const login = (name: string, email: string) => {
  localStorage.setItem("gofood_user", JSON.stringify({ name, email }));
  window.dispatchEvent(new Event('auth-updated'));
};

export const logout = () => {
  localStorage.removeItem("gofood_user");
  window.dispatchEvent(new Event('auth-updated'));
};

export const getUser = () => {
  const user = localStorage.getItem("gofood_user");
  return user ? JSON.parse(user) : null;
};
