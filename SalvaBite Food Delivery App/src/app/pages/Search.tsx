import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, Search as SearchIcon, SlidersHorizontal, X, MapPin } from "lucide-react";
import { useCart } from "../context/CartContext";

interface Product {
  id: number;
  name: string;
  restaurant: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  image: string;
  timeLeft: number;
  latitude: number;
  longitude: number;
  distance?: number;
  category: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Carne Asada con Vegetales",
    restaurant: "Restaurante El Asador",
    originalPrice: 8500,
    discountedPrice: 4500,
    discount: 47,
    image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjB2ZWdldGFibGVzJTIwZGlubmVyfGVufDF8fHx8MTc4MDUzNTI3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    timeLeft: 7847,
    latitude: 9.9333,
    longitude: -84.0833,
    category: "Carnes",
  },
  {
    id: 2,
    name: "Sandwiches Gourmet",
    restaurant: "Café & Deli",
    originalPrice: 4200,
    discountedPrice: 2100,
    discount: 50,
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbmR3aWNoJTIwYnJlYWQlMjBtZWFsfGVufDF8fHx8MTc4MDUzNTI3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    timeLeft: 5423,
    latitude: 9.9281,
    longitude: -84.0907,
    category: "Sandwiches",
  },
  {
    id: 3,
    name: "Tacos al Pastor",
    restaurant: "Taquería La Mexicana",
    originalPrice: 3800,
    discountedPrice: 1900,
    discount: 50,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvcyUyMG1leGljYW4lMjBmb29kfGVufDF8fHx8MTc4MDQ0Njc4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    timeLeft: 3687,
    latitude: 9.9370,
    longitude: -84.0960,
    category: "Mexicana",
  },
  {
    id: 4,
    name: "Pizza Margarita",
    restaurant: "Pizzería Bella Italia",
    originalPrice: 6500,
    discountedPrice: 3250,
    discount: 50,
    image: "https://images.unsplash.com/photo-1550389636-ad25afa7ab44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHNsaWNlJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3ODA0ODg0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    timeLeft: 9234,
    latitude: 9.9250,
    longitude: -84.0750,
    category: "Italiana",
  },
  {
    id: 5,
    name: "Ensalada Mediterránea",
    restaurant: "Green & Fresh",
    originalPrice: 4800,
    discountedPrice: 2400,
    discount: 50,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGJvd2wlMjBoZWFsdGh5fGVufDF8fHx8MTc4MDQ2NjQ0MHww&ixlib=rb-4.1.0&q=80&w=1080",
    timeLeft: 4521,
    latitude: 9.9300,
    longitude: -84.0880,
    category: "Saludable",
  },
  {
    id: 6,
    name: "Hamburguesa Clásica",
    restaurant: "Burger House",
    originalPrice: 5200,
    discountedPrice: 2600,
    discount: 50,
    image: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMGZhc3QlMjBmb29kfGVufDF8fHx8MTc4MDUzNTI3OXww&ixlib=rb-4.1.0&q=80&w=1080",
    timeLeft: 6789,
    latitude: 9.9320,
    longitude: -84.0900,
    category: "Hamburguesas",
  },
];

const categories = ["Todas", "Carnes", "Sandwiches", "Mexicana", "Italiana", "Saludable", "Hamburguesas"];

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function Search() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState(mockProducts);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [filters, setFilters] = useState({
    category: "Todas",
    maxDistance: 10,
    minDiscount: 0,
    maxPrice: 10000,
    sortBy: "relevance" as "relevance" | "distance" | "discount" | "price",
  });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          setUserLocation({ latitude: 9.9281, longitude: -84.0907 });
        }
      );
    } else {
      setUserLocation({ latitude: 9.9281, longitude: -84.0907 });
    }
  }, []);

  useEffect(() => {
    if (userLocation) {
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          distance: calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            product.latitude,
            product.longitude
          ),
        }))
      );
    }
  }, [userLocation]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          timeLeft: product.timeLeft > 0 ? product.timeLeft - 1 : 0,
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.restaurant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filters.category === "Todas" || product.category === filters.category;
    const matchesDistance = !product.distance || product.distance <= filters.maxDistance;
    const matchesDiscount = product.discount >= filters.minDiscount;
    const matchesPrice = product.discountedPrice <= filters.maxPrice;

    return matchesSearch && matchesCategory && matchesDistance && matchesDiscount && matchesPrice;
  });

  if (filters.sortBy === "distance") {
    filteredProducts = [...filteredProducts].sort((a, b) => (a.distance || 0) - (b.distance || 0));
  } else if (filters.sortBy === "discount") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.discount - a.discount);
  } else if (filters.sortBy === "price") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.discountedPrice - b.discountedPrice);
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const clearFilters = () => {
    setFilters({
      category: "Todas",
      maxDistance: 10,
      minDiscount: 0,
      maxPrice: 10000,
      sortBy: "relevance",
    });
  };

  return (
    <div className="min-h-screen bg-[#9CAE8E] pb-24">
      {/* Header */}
      <div className="bg-[#7B8C6F] p-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate("/products")}>
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-white" />
            <h1 className="text-white text-2xl font-script" style={{ fontFamily: 'cursive' }}>
              SalvaBite
            </h1>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar productos o restaurantes..."
            className="w-full pl-10 pr-12 py-3 rounded-lg bg-white outline-none text-[#4A5D3F]"
            autoFocus
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <SlidersHorizontal className={`w-5 h-5 ${showFilters ? 'text-[#4A5D3F]' : 'text-[#6B7D5E]'}`} />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto mt-4 pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilters({ ...filters, category })}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                filters.category === category
                  ? "bg-white text-[#4A5D3F]"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#4A5D3F] font-semibold text-lg">Filtros</h3>
            <button onClick={clearFilters} className="text-[#6B7D5E] text-sm flex items-center gap-1">
              <X className="w-4 h-4" />
              Limpiar
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[#6B7D5E] text-sm block mb-2">
                Distancia máxima: {filters.maxDistance} km
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={filters.maxDistance}
                onChange={(e) => setFilters({ ...filters, maxDistance: Number(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-[#6B7D5E] text-sm block mb-2">
                Descuento mínimo: {filters.minDiscount}%
              </label>
              <input
                type="range"
                min="0"
                max="80"
                step="10"
                value={filters.minDiscount}
                onChange={(e) => setFilters({ ...filters, minDiscount: Number(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-[#6B7D5E] text-sm block mb-2">
                Precio máximo: ₡{filters.maxPrice.toLocaleString()}
              </label>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-[#6B7D5E] text-sm block mb-2">Ordenar por</label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 outline-none text-[#4A5D3F]"
              >
                <option value="relevance">Relevancia</option>
                <option value="distance">Distancia</option>
                <option value="discount">Descuento</option>
                <option value="price">Precio</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="p-4">
        <p className="text-white mb-4">
          {filteredProducts.length} {filteredProducts.length === 1 ? "resultado" : "resultados"}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <SearchIcon className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <p className="text-white text-lg mb-2">No se encontraron resultados</p>
            <p className="text-white/70 text-sm">Intenta ajustar los filtros o cambia tu búsqueda</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{product.discount}%
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="flex justify-between items-center text-white text-sm">
                      <span>Tiempo restante:</span>
                      <span className="font-mono font-bold text-yellow-300">
                        {formatTime(product.timeLeft)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-[#4A5D3F] mb-1">{product.name}</h3>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-[#6B7D5E]">{product.restaurant}</p>
                    {product.distance !== undefined && (
                      <div className="flex items-center gap-1 text-xs text-[#6B7D5E]">
                        <MapPin className="w-3 h-3" />
                        <span>{product.distance.toFixed(1)} km</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-gray-500 line-through">
                        ₡{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="text-2xl font-bold text-[#4A5D3F]">
                        ₡{product.discountedPrice.toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-[#4A5D3F] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#3D4D34] transition-colors"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
