import { useState } from "react";
import { useNavigate } from "react-router";
import { Leaf, Mail, Lock, User, MapPin, Camera } from "lucide-react";
import { useUser } from "../context/UserContext";
import { useAuth } from "../context/AuthContext";

export function Register() {
  const navigate = useNavigate();
  const { setCurrentUser, registerUser } = useUser();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    location: "",
    bio: "",
  });
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }
    const newUser = {
      name: formData.name,
      email: formData.email,
      phone: "",
      location: formData.location,
      bio: formData.bio,
    };
    setCurrentUser(newUser);
    registerUser(newUser);
    login();
    alert("¡Registro exitoso! Bienvenido a SalvaBite");
    navigate("/products");
  };

  const handleOAuthRegister = (provider: string) => {
    // Aquí iría la lógica de OAuth
    login();
    alert(`Registrándose con ${provider}...`);
    navigate("/products");
  };

  return (
    <div className="min-h-screen bg-[#9CAE8E] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full bg-white/30 border-4 border-white flex items-center justify-center">
              <Leaf className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-white text-3xl font-script mb-2" style={{ fontFamily: 'cursive' }}>
            SalvaBite
          </h1>
          <p className="text-white/90 text-sm text-center">
            Únete a nuestra comunidad
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          <h2 className="text-white text-xl mb-4">Crear cuenta</h2>

          {/* Profile Image Upload */}
          <div className="flex justify-center mb-4">
            <label className="relative cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center overflow-hidden">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-8 h-8 text-white" />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#4A5D3F] rounded-full flex items-center justify-center border-2 border-white">
                <Camera className="w-3 h-3 text-white" />
              </div>
            </label>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Nombre completo</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="Tu nombre"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Ubicación</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="San José, Costa Rica"
              />
            </div>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="Mínimo 8 caracteres"
                required
                minLength={8}
              />
            </div>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Confirmar contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="Confirma tu contraseña"
                required
                minLength={8}
              />
            </div>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Biografía (opcional)</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50 resize-none"
              placeholder="Cuéntanos sobre ti..."
              rows={3}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#4A5D3F] text-white rounded-lg font-medium hover:bg-[#3D4D34] transition-colors mt-4"
          >
            Registrarse
          </button>

          <p className="text-white/80 text-xs text-center">
            ¿Ya tienes cuenta?{" "}
            <span onClick={() => navigate("/")} className="underline cursor-pointer">
              Inicia sesión aquí
            </span>
          </p>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#9CAE8E] text-white/80">o regístrate con</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleOAuthRegister("Google")}
              className="w-full py-3 bg-white rounded-lg font-medium text-[#4A5D3F] hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar con Google
            </button>

            <button
              type="button"
              onClick={() => handleOAuthRegister("Facebook")}
              className="w-full py-3 bg-[#1877F2] text-white rounded-lg font-medium hover:bg-[#166FE5] transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Continuar con Facebook
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
