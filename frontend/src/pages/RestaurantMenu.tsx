import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Star, Clock, MapPin, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import FoodCard from "@/components/FoodCard";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Restaurant } from "@/components/RestaurantCard";
import { FoodItem } from "@/data/foodItems";
import { getApiUrl } from "@/lib/api";

const RestaurantMenu = () => {
  const { id } = useParams();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<FoodItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        // Fetch restaurant details
        const restResponse = await fetch(getApiUrl(`/api/restaurants/${id}`));
        if (restResponse.ok) {
          const restData = await restResponse.json();
          setRestaurant(restData);
        }

        // Fetch menu items
        const menuResponse = await fetch(getApiUrl(`/api/restaurants/${id}/menu`));
        if (menuResponse.ok) {
          const menuData = await menuResponse.json();
          setMenuItems(menuData);
        }
      } catch (error) {
        console.error('Error fetching restaurant data:', error);
      }
    };

    if (id) {
      fetchRestaurantData();
    }
  }, [id]);

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!restaurant) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setLoginModalOpen(true)} />

      <main className="container mx-auto px-4 py-8">
        {/* Restaurant Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-1/3 lg:w-1/4 aspect-video md:aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src={restaurant.imageUrl}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">{restaurant.name}</h1>
                  <p className="text-muted-foreground text-lg mb-1">{restaurant.cuisine}</p>
                  <div className="flex items-center text-muted-foreground gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{restaurant.location}</span>
                  </div>
                </div>
                <div className="bg-card border rounded-lg p-2 text-center min-w-[80px]">
                  <div className="flex items-center justify-center gap-1 font-bold text-lg text-green-600">
                    <Star className="h-4 w-4 fill-current" />
                    {restaurant.rating}
                  </div>
                  <div className="text-xs text-muted-foreground border-t mt-1 pt-1">
                    Rating
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex gap-6 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {restaurant.deliveryTime}
                </div>
                <div>₹{restaurant.priceForTwo} for two</div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Menu</h2>
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search in menu..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No items found matching your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </main>

      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </div>
  );
};

export default RestaurantMenu;
