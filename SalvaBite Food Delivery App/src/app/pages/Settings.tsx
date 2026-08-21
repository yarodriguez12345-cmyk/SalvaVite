import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, Lock, Bell, MapPin, Globe, Shield, Trash2, ChevronRight, Eye, EyeOff } from "lucide-react";

export function Settings() {
  const navigate = useNavigate();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [settings, setSettings] = useState({
    notifications: {
      newOffers: true,
      nearbyRestaurants: true,
      orderUpdates: true,
      promotions: false,
    },
    privacy: {
      profileVisible: true,
      locationSharing: true,
      activityTracking: true,
    },
  });

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }
    if (passwordData.newPassword.length < 8) {
      alert("La contraseña debe tener al menos 8 caracteres");
      return;
    }
    // Aquí iría la lógica real de cambio de contraseña
    alert("Contraseña cambiada exitosamente");
    setShowPasswordModal(false);
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleDeactivateAccount = () => {
    // Aquí iría la lógica de desactivación
    alert("Cuenta desactivada temporalmente");
    navigate("/");
  };

  const handleDeleteAccount = () => {
    // Aquí iría la lógica de eliminación permanente
    if (window.confirm("¿Estás seguro? Esta acción no se puede deshacer.")) {
      alert("Cuenta eliminada permanentemente");
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#9CAE8E] pb-24">
      {/* Header */}
      <div className="bg-[#7B8C6F] p-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate("/profile")}>
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-white" />
            <h1 className="text-white text-2xl font-script" style={{ fontFamily: 'cursive' }}>
              SalvaBite
            </h1>
          </div>
        </div>
        <h2 className="text-white text-xl">Configuración</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Account Security */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Seguridad de la cuenta</h3>
          <div className="space-y-3">
            <button
              onClick={() => setShowPasswordModal(true)}
              className="w-full bg-white rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F] font-medium">Cambiar contraseña</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#6B7D5E]" />
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Notificaciones</h3>
          <div className="bg-white rounded-xl p-4 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Nuevas ofertas</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.newOffers}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, newOffers: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Restaurantes cercanos</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.nearbyRestaurants}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, nearbyRestaurants: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Actualizaciones de pedidos</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.orderUpdates}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, orderUpdates: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Promociones</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.promotions}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, promotions: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Privacidad</h3>
          <div className="bg-white rounded-xl p-4 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Perfil visible</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.privacy.profileVisible}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      privacy: { ...settings.privacy, profileVisible: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Compartir ubicación</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.privacy.locationSharing}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      privacy: { ...settings.privacy, locationSharing: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#6B7D5E]" />
                <span className="text-[#4A5D3F]">Rastreo de actividad</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.privacy.activityTracking}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      privacy: { ...settings.privacy, activityTracking: e.target.checked },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A5D3F]"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Zona de peligro</h3>
          <div className="space-y-3">
            <button
              onClick={handleDeactivateAccount}
              className="w-full bg-orange-100 rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-orange-200 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-orange-600" />
                <span className="text-orange-600 font-medium">Desactivar cuenta temporalmente</span>
              </div>
            </button>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="w-full bg-red-100 rounded-xl p-4 shadow-md flex items-center justify-between hover:bg-red-200 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-red-600" />
                <span className="text-red-600 font-medium">Eliminar cuenta permanentemente</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-[#4A5D3F] text-xl font-semibold mb-4">Cambiar contraseña</h3>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="text-[#6B7D5E] text-sm block mb-2">Contraseña actual</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, currentPassword: e.target.value })
                    }
                    className="w-full pl-12 pr-12 py-3 rounded-lg border border-gray-300 outline-none text-[#4A5D3F]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7D5E]"
                  >
                    {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[#6B7D5E] text-sm block mb-2">Nueva contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, newPassword: e.target.value })
                    }
                    className="w-full pl-12 pr-12 py-3 rounded-lg border border-gray-300 outline-none text-[#4A5D3F]"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7D5E]"
                  >
                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[#6B7D5E] text-sm block mb-2">Confirmar nueva contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 outline-none text-[#4A5D3F]"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 py-3 border border-gray-300 rounded-lg font-medium text-[#6B7D5E] hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#4A5D3F] text-white rounded-lg font-medium hover:bg-[#3D4D34] transition-colors"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-red-600 text-xl font-semibold mb-4">¿Eliminar cuenta?</h3>
            <p className="text-[#6B7D5E] mb-6">
              Esta acción es permanente y no se puede deshacer. Perderás todo tu historial, estadísticas y datos guardados.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 border border-gray-300 rounded-lg font-medium text-[#6B7D5E] hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
