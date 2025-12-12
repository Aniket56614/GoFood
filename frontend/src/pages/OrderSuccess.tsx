import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Order } from "@/utils/cartUtils";

const OrderSuccess = () => {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const location = useLocation();
  const order = location.state?.order as Order | undefined;

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setLoginModalOpen(true)} />

      <main className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto text-center">
          <CardContent className="pt-12 pb-8">
            <div className="mb-6">
              <CheckCircle2 className="h-24 w-24 mx-auto text-success animate-scale-in" />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-success">
              Order Placed Successfully!
            </h1>

            {order && (
              <>
                <p className="text-lg text-muted-foreground mb-2">
                  Order ID: <span className="font-semibold text-foreground">{order.id}</span>
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Estimated Delivery: <span className="font-semibold text-foreground">{order.estimatedDelivery}</span>
                </p>
              </>
            )}

            {!order && (
              <p className="text-lg text-muted-foreground mb-8">
                Estimated Delivery: <span className="font-semibold text-foreground">30-45 minutes</span>
              </p>
            )}

            <div className="bg-muted/50 rounded-lg p-6 mb-8">
              <h2 className="font-semibold mb-2">What happens next?</h2>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>✅ Your order is being prepared</li>
                <li>📦 It will be out for delivery soon</li>
                <li>🚚 You'll receive it hot and fresh</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <Button size="lg" className="gap-2">
                  <Home className="h-5 w-5" />
                  Back to Home
                </Button>
              </Link>
              <Link to="/orders">
                <Button size="lg" variant="outline">
                  View Order History
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </div>
  );
};

export default OrderSuccess;
