import { useState } from "react";
import { useNavigate } from "react-router";
import { Leaf, Mail, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { findUserByEmail, setCurrentUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Por favor completa correo y contraseña.");
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    setError("");
    // Si el correo pertenece a un usuario ya registrado en esta sesión,
    // cargamos sus datos reales. Si no, usamos el perfil de ejemplo.
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      setCurrentUser(existingUser);
    }
    login();
    navigate("/products");
  };

  return (
    <div className="min-h-screen bg-[#9CAE8E] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="flex flex-col items-center mb-12">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full bg-white/30 border-4 border-white flex items-center justify-center">
              <Leaf className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-white text-4xl font-script mb-2" style={{ fontFamily: 'cursive' }}>
            SalvaBite
          </h1>
          <p className="text-white/90 text-sm text-center">
            Nada se pierde, todo se disfruta ♡
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <h2 className="text-white text-2xl mb-6">Inicio de sesión</h2>
          
          <div>
            <label className="text-white/90 text-sm block mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div>
            <label className="text-white/90 text-sm block mb-2">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/90 border-none outline-none text-[#4A5D3F] placeholder:text-[#6B7D5E]/50"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-100 bg-red-500/40 rounded-lg px-3 py-2 text-sm text-center" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#4A5D3F] text-white rounded-lg font-medium hover:bg-[#3D4D34] transition-colors mt-6"
          >
            Entrar
          </button>

          <p className="text-white/80 text-xs text-center">
            ¿No tienes una cuenta?{" "}
            <span onClick={() => navigate("/register")} className="underline cursor-pointer">
              Regístrate aquí
            </span>
          </p>

          <p className="text-white/80 text-xs text-center">
            <span onClick={() => navigate("/forgot-password")} className="underline cursor-pointer">
              ¿Olvidaste tu contraseña?
            </span>
          </p>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#9CAE8E] text-white/80">o</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => { login(); navigate("/products"); }}
            className="w-full py-3 bg-white rounded-lg font-medium text-[#4A5D3F] hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continuar con Google
          </button>
        </form>
      </div>
    </div>
  );
}
