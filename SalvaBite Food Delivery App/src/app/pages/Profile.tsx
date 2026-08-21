import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, User, Mail, Phone, MapPin, Award, TrendingUp, Heart, LogOut, Settings, ChevronRight } from "lucide-react";
import { useUser } from "../context/UserContext";
import { useAuth } from "../context/AuthContext";

export function Profile() {
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const { logout } = useAuth();

  const userStats = {
    foodSaved: 12.5,
    moneySaved: 45800,
    orders: 23,
    co2Reduced: 8.3,
  };

  const handleLogout = () => {
    logout();
    navigate("/");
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
      </div>

      {/* Profile Header */}
      <div className="p-6">
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-[#7B8C6F] rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-[#4A5D3F] text-2xl font-bold">{currentUser.name}</h2>
              <p className="text-[#6B7D5E]">Miembro desde Marzo 2026</p>
            </div>
          </div>
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-3 text-[#6B7D5E]">
              <Mail className="w-5 h-5" />
              <span>{currentUser.email}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7D5E]">
              <Phone className="w-5 h-5" />
              <span>{currentUser.phone || "Sin número registrado"}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7D5E]">
              <MapPin className="w-5 h-5" />
              <span>{currentUser.location || "Sin ubicación registrada"}</span>
            </div>
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="mb-6">
          <h3 className="text-white text-xl font-semibold mb-4">Tu impacto ambiental</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#4A5D3F]">{userStats.foodSaved} kg</p>
              <p className="text-sm text-[#6B7D5E]">Comida salvada</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#4A5D3F]">₡{userStats.moneySaved.toLocaleString()}</p>
              <p className="text-sm text-[#6B7D5E]">Ahorro total</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#4A5D3F]">{userStats.orders}</p>
              <p className="text-sm text-[#6B7D5E]">Pedidos realizados</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#4A5D3F]">{userStats.co2Reduced} kg</p>
              <p className="text-sm text-[#6B7D5E]">CO₂ reducido</p>
            </div>
          </div>
        </div>

        {/* Achievement Badge */}
        <div className="bg-gradient-to-r from-[#7B8C6F] to-[#5A6B4E] rounded-xl p-6 mb-6 text-white shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
              <Award className="w-8 h-8 text-yellow-800" />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">🌟 Eco Guerrero</h4>
              <p className="text-sm text-white/90">Has salvado más de 10 kg de comida. ¡Increíble trabajo!</p>
            </div>
          </div>
        </div>

        {/* Edit Profile Button */}
        <button
          onClick={() => navigate("/edit-profile")}
          className="w-full bg-white rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-gray-50 transition-colors mb-3"
        >
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-[#6B7D5E]" />
            <span className="text-[#4A5D3F] font-medium">Editar perfil</span>
          </div>
          <ChevronRight className="w-5 h-5 text-[#6B7D5E]" />
        </button>

        {/* Settings Menu */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => navigate("/settings")}
            className="w-full bg-white rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-[#6B7D5E]" />
              <span className="text-[#4A5D3F] font-medium">Configuración</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B7D5E]" />
          </button>

          <button className="w-full bg-white rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-[#6B7D5E]" />
              <span className="text-[#4A5D3F] font-medium">Mis favoritos</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B7D5E]" />
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-white rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-red-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-red-500" />
              <span className="text-red-500 font-medium">Cerrar sesión</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
