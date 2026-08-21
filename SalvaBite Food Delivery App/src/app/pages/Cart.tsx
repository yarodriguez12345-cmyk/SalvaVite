import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, getTotalPrice, getTotalSavings, clearCart } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) return;
    // Aquí iría la lógica de checkout real
    alert("¡Gracias por tu pedido! Tu comida llegará pronto.");
    clearCart();
    navigate("/products");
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
        <h2 className="text-white text-xl">Tu Carrito</h2>
      </div>

      {/* Cart Content */}
      <div className="p-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <ShoppingBag className="w-20 h-20 text-white/50 mb-4" />
            <p className="text-white text-lg mb-2">Tu carrito está vacío</p>
            <p className="text-white/70 text-sm mb-6">¡Agrega productos para salvar comida!</p>
            <button
              onClick={() => navigate("/products")}
              className="bg-[#4A5D3F] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#3D4D34] transition-colors"
            >
              Ver productos
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-md">
                  <div className="flex gap-4 p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#4A5D3F] font-semibold mb-1 truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#6B7D5E] mb-2">{item.restaurant}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500 line-through">
                          ₡{item.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-lg font-bold text-[#4A5D3F]">
                          ₡{item.discountedPrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center bg-white rounded hover:bg-gray-100"
                          >
                            <Minus className="w-4 h-4 text-[#4A5D3F]" />
                          </button>
                          <span className="text-[#4A5D3F] font-semibold w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center bg-white rounded hover:bg-gray-100"
                          >
                            <Plus className="w-4 h-4 text-[#4A5D3F]" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-600 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Card */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-6">
              <h3 className="text-[#4A5D3F] font-semibold text-lg mb-4">Resumen del pedido</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-[#6B7D5E]">
                  <span>Subtotal</span>
                  <span>₡{(getTotalPrice() + getTotalSavings()).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Ahorro</span>
                  <span>-₡{getTotalSavings().toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between text-[#4A5D3F] font-bold text-xl">
                    <span>Total</span>
                    <span>₡{getTotalPrice().toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-green-800">
                  🌱 Estás salvando <strong>{getTotalSavings().toLocaleString()} colones</strong> y ayudando a reducir el desperdicio de alimentos
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Checkout Button */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg border-t border-gray-200">
          <button
            onClick={handleCheckout}
            className="w-full bg-[#4A5D3F] text-white py-4 rounded-lg font-semibold hover:bg-[#3D4D34] transition-colors text-lg"
          >
            Proceder al pago • ₡{getTotalPrice().toLocaleString()}
          </button>
        </div>
      )}
    </div>
  );
}
