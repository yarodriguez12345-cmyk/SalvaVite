import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, Bell, Tag, Store, Clock } from "lucide-react";

interface Notification {
  id: number;
  type: "discount" | "expiring" | "new" | "saved";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: "discount",
    title: "¡50% de descuento!",
    message: "Hamburguesa Clásica en Burger House - Solo quedan 2 horas",
    time: "Hace 5 min",
    read: false,
  },
  {
    id: 2,
    type: "new",
    title: "Nuevos productos cerca",
    message: "3 restaurantes agregaron productos con descuento en tu zona",
    time: "Hace 15 min",
    read: false,
  },
  {
    id: 3,
    type: "expiring",
    title: "¡Última oportunidad!",
    message: "Pizza Margarita en Bella Italia - Expira en 1 hora",
    time: "Hace 30 min",
    read: false,
  },
  {
    id: 4,
    type: "saved",
    title: "¡Felicidades!",
    message: "Has salvado 4.2 kg de comida este mes. ¡Sigue así!",
    time: "Hace 2 horas",
    read: true,
  },
  {
    id: 5,
    type: "discount",
    title: "Oferta especial",
    message: "Ensaladas frescas con 60% de descuento en Green & Fresh",
    time: "Hace 3 horas",
    read: true,
  },
];

function getIcon(type: Notification["type"]) {
  switch (type) {
    case "discount":
      return <Tag className="w-5 h-5" />;
    case "expiring":
      return <Clock className="w-5 h-5" />;
    case "new":
      return <Store className="w-5 h-5" />;
    case "saved":
      return <Leaf className="w-5 h-5" />;
    default:
      return <Bell className="w-5 h-5" />;
  }
}

function getIconColor(type: Notification["type"]) {
  switch (type) {
    case "discount":
      return "bg-red-500";
    case "expiring":
      return "bg-orange-500";
    case "new":
      return "bg-blue-500";
    case "saved":
      return "bg-green-600";
    default:
      return "bg-gray-500";
  }
}

export function Notifications() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#9CAE8E]">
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
        <p className="text-white/90 text-sm text-center">
          Nada se pierde, todo se disfruta ♡
        </p>
      </div>

      {/* Notifications Header */}
      <div className="p-6">
        <h2 className="text-white text-xl font-semibold mb-4">Lista de notificaciones</h2>
        
        {/* Notifications List */}
        <div className="space-y-3">
          {mockNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl p-4 shadow-sm flex items-start gap-4 ${
                !notification.read ? "border-l-4 border-[#4A5D3F]" : ""
              }`}
            >
              <div className={`${getIconColor(notification.type)} text-white p-3 rounded-full flex-shrink-0`}>
                {getIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className={`text-[#4A5D3F] font-semibold ${!notification.read ? "font-bold" : ""}`}>
                    {notification.title}
                  </h3>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-[#4A5D3F] rounded-full flex-shrink-0 mt-1"></div>
                  )}
                </div>
                <p className="text-sm text-[#6B7D5E] mb-2">{notification.message}</p>
                <p className="text-xs text-gray-400">{notification.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (commented out since we have notifications) */}
        {/* <div className="text-center py-12">
          <Bell className="w-16 h-16 text-white/50 mx-auto mb-4" />
          <p className="text-white/70">No tienes notificaciones nuevas</p>
        </div> */}
      </div>
    </div>
  );
}
