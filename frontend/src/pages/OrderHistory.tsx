import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { getOrders, Order } from "@/utils/cartUtils";
import { toast } from "sonner";
import { getAuthHeaders, isLoggedIn, logout } from "@/lib/auth";
import { getApiUrl } from "@/lib/api";

interface ApiOrderItem {
  id?: string;
  foodId?: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  type?: "veg" | "non-veg";
}

interface ApiOrder {
  id?: string;
  _id?: string;
  items: ApiOrderItem[];
  totalAmount: number;
  deliveryAddress: string;
  contactNumber: string;
  customerName: string;
  paymentMethod?: string;
  paymentStatus?: string;
  orderStatus?: string;
  createdAt: string;
}

const getEstimatedDeliveryTime = (dateValue: string) => {
  const deliveryTime = new Date(new Date(dateValue).getTime() + 35 * 60000);
  return deliveryTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const mapApiOrderToOrder = (order: ApiOrder): Order => {
  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.max(order.totalAmount - subtotal, 0);

  return {
    id: order.id || order._id || `ORD-${Date.now()}`,
    items: order.items.map((item, index) => ({
      id: item.foodId || item.id || `${order.id || order._id}-${index}`,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl || "/placeholder.svg",
      type: item.type || "veg",
    })),
    subtotal,
    tax,
    total: order.totalAmount,
    deliveryAddress: order.deliveryAddress,
    contactNumber: order.contactNumber,
    customerName: order.customerName,
    orderDate: new Date(order.createdAt).toLocaleString(),
    estimatedDelivery: getEstimatedDeliveryTime(order.createdAt),
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    orderStatus: order.orderStatus,
  };
};

const OrderHistory = () => {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      toast.error("Please login to view your orders");
      navigate("/login", { state: { from: "/orders" } });
      return;
    }

    let ignore = false;

    const loadOrders = async () => {
      try {
        const response = await fetch(getApiUrl("/api/orders/my-orders"), {
          headers: {
            ...getAuthHeaders(),
          },
        });

        if (response.status === 401) {
          logout();
          toast.error("Your session expired. Please log in again.");
          navigate("/login", { state: { from: "/orders" } });
          return;
        }

        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.message || "Unable to load your orders right now.");
        }

        if (!ignore) {
          setOrders(Array.isArray(payload) ? payload.map(mapApiOrderToOrder) : []);
        }
      } catch (error) {
        if (!ignore) {
          setOrders(getOrders());
        }
      }
    };

    loadOrders();

    return () => {
      ignore = true;
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setLoginModalOpen(true)} />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Order History</h1>

        {orders.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent className="pt-6">
              <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold mb-2">No orders yet</h2>
              <p className="text-muted-foreground mb-6">
                Start ordering delicious food to see your order history here
              </p>
              <Button onClick={() => navigate("/explore")} size="lg">
                Explore Food
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Order #{order.id}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Placed on {order.orderDate}
                      </p>
                    </div>
                    <Badge className="w-fit">{order.orderStatus || "Delivered"}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Order Items */}
                  <div className="space-y-3 mb-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.type === "veg" ? "🟢" : "🔴"} Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-semibold">₹{item.price * item.quantity}</p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  {/* Order Summary */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Delivery Details</h4>
                      <p className="text-sm text-muted-foreground mb-1">
                        <span className="font-medium">Name:</span> {order.customerName}
                      </p>
                      <p className="text-sm text-muted-foreground mb-1">
                        <span className="font-medium">Address:</span> {order.deliveryAddress}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Phone:</span> {order.contactNumber}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Payment Summary</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span>₹{order.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Tax</span>
                          <span>₹{order.tax.toFixed(2)}</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between font-semibold text-base">
                          <span>Total</span>
                          <span className="text-primary">₹{order.total.toFixed(2)}</span>
                        </div>
                        {order.paymentMethod && (
                          <div className="flex justify-between pt-2 text-muted-foreground">
                            <span>Payment</span>
                            <span>{order.paymentMethod}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </div>
  );
};

export default OrderHistory;
