import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { getOrders, isLoggedIn, Order } from "@/utils/cartUtils";
import { toast } from "sonner";

const OrderHistory = () => {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in, redirect if not
    if (!isLoggedIn()) {
      toast.error("Please login to view your orders");
      setLoginModalOpen(true);
      setTimeout(() => navigate("/"), 2000);
      return;
    }

    // Load orders from localStorage
    setOrders(getOrders());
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
                    <Badge className="w-fit">Delivered</Badge>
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
