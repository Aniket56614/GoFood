import { useState, useMemo, useEffect } from "react";
import Navbar from "@/components/Navbar";
import FoodCard from "@/components/FoodCard";
import LoginModal from "@/components/LoginModal";
import { FoodItem } from "@/data/foodItems";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { getApiUrl } from "@/lib/api";

const cuisines = ["All", "Indian", "Chinese", "Italian", "Fast Food", "Desserts", "Beverages"];

const ExploreFood = () => {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedType, setSelectedType] = useState<"all" | "veg" | "non-veg">("all");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState("popularity");
  const [searchQuery, setSearchQuery] = useState("");
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const response = await fetch(getApiUrl('/api/food'));
        if (response.ok) {
          const data = await response.json();
          setFoodItems(data);
        } else {
          console.error('Failed to fetch food items');
        }
      } catch (error) {
        console.error('Error fetching food items:', error);
      }
    };

    fetchFoodItems();
  }, []);

  // Filter logic - checks cuisine, type (veg/non-veg), price range, and search query
  const filteredItems = useMemo(() => {
    const filtered = foodItems.filter((item) => {
      const cuisineMatch = selectedCuisine === "All" || item.cuisine === selectedCuisine;
      const typeMatch = selectedType === "all" || item.type === selectedType;
      const priceMatch = item.price >= priceRange[0] && item.price <= priceRange[1];
      const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return cuisineMatch && typeMatch && priceMatch && searchMatch;
    });

    // Sort logic - by price or rating
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "popularity") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [selectedCuisine, selectedType, priceRange, sortBy, foodItems, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setLoginModalOpen(true)} />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Explore Food</h1>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input
            type="text"
            placeholder="Search for food..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filters Section */}
        <div className="bg-card rounded-lg border p-6 mb-8 space-y-6">
          {/* Cuisine Filter */}
          <div>
            <h3 className="font-semibold mb-3">Cuisine</h3>
            <div className="flex flex-wrap gap-2">
              {cuisines.map((cuisine) => (
                <Badge
                  key={cuisine}
                  variant={selectedCuisine === cuisine ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedCuisine(cuisine)}
                >
                  {cuisine}
                </Badge>
              ))}
            </div>
          </div>

          {/* Veg/Non-Veg Filter */}
          <div>
            <h3 className="font-semibold mb-3">Food Type</h3>
            <div className="flex gap-2">
              <Button
                variant={selectedType === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("all")}
              >
                All
              </Button>
              <Button
                variant={selectedType === "veg" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("veg")}
              >
                🟢 Veg
              </Button>
              <Button
                variant={selectedType === "non-veg" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("non-veg")}
              >
                🔴 Non-Veg
              </Button>
            </div>
          </div>

          {/* Price Range Filter */}
          <div>
            <h3 className="font-semibold mb-3">
              Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
            </h3>
            <Slider
              min={0}
              max={500}
              step={10}
              value={priceRange}
              onValueChange={setPriceRange}
              className="w-full"
            />
          </div>

          {/* Sort By */}
          <div>
            <h3 className="font-semibold mb-3">Sort By</h3>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-muted-foreground">
          Showing {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
        </div>

        {/* Food Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No items match your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </div>
  );
};

export default ExploreFood;
