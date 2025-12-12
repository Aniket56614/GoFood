import { Star, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export interface Restaurant {
  id: number;
  name: string;
  imageUrl: string;
  rating: number;
  cuisine: string;
  deliveryTime: string;
  priceForTwo: number;
  location: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  return (
    <Link to={`/restaurant/${restaurant.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
            <h3 className="text-white font-bold text-xl truncate">{restaurant.name}</h3>
            <p className="text-white/80 text-sm truncate">{restaurant.cuisine}</p>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <Badge variant={restaurant.rating >= 4 ? "default" : "secondary"} className="gap-1">
              <Star className="h-3 w-3 fill-current" />
              {restaurant.rating}
            </Badge>
            <div className="flex items-center text-muted-foreground text-sm gap-1">
              <Clock className="h-3 w-3" />
              {restaurant.deliveryTime}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1 truncate max-w-[60%]">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{restaurant.location}</span>
            </div>
            <div className="font-medium">₹{restaurant.priceForTwo} for two</div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default RestaurantCard;
