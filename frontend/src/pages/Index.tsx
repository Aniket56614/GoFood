import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import LoginModal from "@/components/LoginModal";
import RestaurantCard, { Restaurant } from "@/components/RestaurantCard";
import { Button } from "@/components/ui/button";
import { getApiUrl } from "@/lib/api";

const Index = () => {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch(getApiUrl('/api/restaurants'));
        if (response.ok) {
          const data = await response.json();
          setRestaurants(data);
        }
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setLoginModalOpen(true)} />
      
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Order Delicious Food Anytime
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover amazing restaurants, cuisines, and dishes. Get your favorite food delivered hot and fresh to your doorstep.
            </p>
          </div>

          {/* Carousel */}
          <HeroCarousel />
        </section>

        {/* Top Restaurants Section */}
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-8">Top Restaurants Near You</h2>
          
          {restaurants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading restaurants...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="bg-muted/50 py-16 mt-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose GoFood?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🚀</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground">
                  Get your food delivered in 30-45 minutes with our quick delivery service
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🍽️</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Wide Variety</h3>
                <p className="text-muted-foreground">
                  Choose from hundreds of dishes across multiple cuisines
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⭐</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Food</h3>
                <p className="text-muted-foreground">
                  Fresh ingredients and top-rated restaurants guaranteed
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </div>
  );
};

export default Index;
