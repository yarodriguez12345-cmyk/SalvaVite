import { useState } from "react";
import { useNavigate } from "react-router";
import { Leaf, Mail, ArrowLeft, CheckCircle } from "lucide-react";

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica real de envío de email
    setEmailSent(true);
  };

  const handleResend = () => {
    // Lógica para reenviar email
    alert("Email de recuperación reenviado");
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-[#9CAE8E] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-white text-3xl font-script mb-2" style={{ fontFamily: 'cursive' }}>
              ¡Email enviado!
            </h1>
            <p className="text-white/90 text-center mb-6">
              Hemos enviado instrucciones de recuperación a <strong>{email}</strong>
            </p>
            <p className="text-white/80 text-sm text-center mb-8">
              Por favor revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
            </p>

            <div className="space-y-3 w-full">
              <button
                onClick={() => navigate("/")}
                className="w-full py-3 bg-[#4A5D3F] text-white rounded-lg font-medium hover:bg-[#3D4D34] transition-colors"
              >
                Volver al inicio de sesión
              </button>
              <button
                onClick={handleResend}
                className="w-full py-3 bg-white/20 text-white rounded-lg font-medium hover:bg-white/30 transition-colors"
              >
                Reenviar email
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            Recupera tu contraseña
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-white/90 mb-6 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver al inicio</span>
        </button>

        {/* Recovery Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-white text-2xl mb-2">¿Olvidaste tu contraseña?</h2>
          <p className="text-white/80 text-sm mb-6">
            No te preocupes, te enviaremos instrucciones para restablecerla.
          </p>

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
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#4A5D3F] text-white rounded-lg font-medium hover:bg-[#3D4D34] transition-colors mt-6"
          >
            Enviar instrucciones
          </button>
        </form>
      </div>
    </div>
  );
}
