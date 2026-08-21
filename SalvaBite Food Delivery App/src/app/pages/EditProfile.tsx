import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, User, Mail, Phone, MapPin, Camera, Save } from "lucide-react";
import { useUser } from "../context/UserContext";

export function EditProfile() {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useUser();
  const [formData, setFormData] = useState(currentUser);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [coverImage, setCoverImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: "profile" | "cover") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === "profile") {
          setProfileImage(reader.result as string);
        } else {
          setCoverImage(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser(formData);
    alert("Perfil actualizado exitosamente");
    navigate("/profile");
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
        <h2 className="text-white text-xl">Editar perfil</h2>
      </div>

      <form onSubmit={handleSave} className="p-6">
        {/* Cover Image */}
        <div className="mb-6">
          <label className="block">
            <div className="relative h-40 bg-gradient-to-r from-[#7B8C6F] to-[#5A6B4E] rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
              {coverImage ? (
                <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-white">
                    <Camera className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Agregar foto de portada</p>
                  </div>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "cover")}
                className="hidden"
              />
            </div>
          </label>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center mb-8 -mt-20">
          <label className="relative cursor-pointer">
            <div className="w-32 h-32 rounded-full bg-[#7B8C6F] border-4 border-white flex items-center justify-center overflow-hidden">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-16 h-16 text-white" />
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "profile")}
              className="hidden"
            />
            <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#4A5D3F] rounded-full flex items-center justify-center border-4 border-white">
              <Camera className="w-5 h-5 text-white" />
            </div>
          </label>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-white text-sm block mb-2">Nombre completo</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white outline-none text-[#4A5D3F]"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm block mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white outline-none text-[#4A5D3F]"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm block mb-2">Teléfono</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white outline-none text-[#4A5D3F]"
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm block mb-2">Ubicación</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white outline-none text-[#4A5D3F]"
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm block mb-2">Biografía</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white outline-none text-[#4A5D3F] resize-none"
              rows={4}
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3 bg-[#4A5D3F] text-white rounded-lg font-semibold hover:bg-[#3D4D34] transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Guardar cambios
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
