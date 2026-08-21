import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Leaf, Users, ShoppingBag, AlertTriangle, Ban, Trash2, CheckCircle, XCircle, Search } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  status: "active" | "suspended" | "deleted";
  joinDate: string;
  orders: number;
  violations: number;
}

interface ReportedContent {
  id: number;
  type: "product" | "user" | "review";
  reportedBy: string;
  reason: string;
  date: string;
  status: "pending" | "resolved" | "dismissed";
  details: string;
}

const mockUsers: User[] = [
  {
    id: 1,
    name: "María González",
    email: "maria@email.com",
    status: "active",
    joinDate: "2026-03-15",
    orders: 23,
    violations: 0,
  },
  {
    id: 2,
    name: "Carlos Ramírez",
    email: "carlos@email.com",
    status: "active",
    joinDate: "2026-04-01",
    orders: 15,
    violations: 0,
  },
  {
    id: 3,
    name: "Ana Mora",
    email: "ana@email.com",
    status: "suspended",
    joinDate: "2026-02-10",
    orders: 8,
    violations: 2,
  },
];

const mockReports: ReportedContent[] = [
  {
    id: 1,
    type: "product",
    reportedBy: "Juan Pérez",
    reason: "Producto en mal estado",
    date: "2026-06-04",
    status: "pending",
    details: "El producto llegó en mal estado, no cumple con los estándares de calidad",
  },
  {
    id: 2,
    type: "user",
    reportedBy: "Laura Sánchez",
    reason: "Comportamiento inapropiado",
    date: "2026-06-03",
    status: "pending",
    details: "Usuario usa lenguaje ofensivo en las reseñas",
  },
  {
    id: 3,
    type: "review",
    reportedBy: "Pedro López",
    reason: "Spam",
    date: "2026-06-02",
    status: "resolved",
    details: "Reseña con contenido publicitario no relacionado",
  },
];

export function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"users" | "reports">("users");
  const [users, setUsers] = useState(mockUsers);
  const [reports, setReports] = useState(mockReports);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedReport, setSelectedReport] = useState<ReportedContent | null>(null);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingReports = reports.filter((r) => r.status === "pending");

  const handleSuspendUser = (userId: number) => {
    if (window.confirm("¿Estás seguro de suspender esta cuenta?")) {
      setUsers(users.map((u) => (u.id === userId ? { ...u, status: "suspended" as const } : u)));
      setSelectedUser(null);
      alert("Usuario suspendido exitosamente");
    }
  };

  const handleActivateUser = (userId: number) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status: "active" as const } : u)));
    setSelectedUser(null);
    alert("Usuario activado exitosamente");
  };

  const handleDeleteUser = (userId: number) => {
    if (window.confirm("¿Estás seguro de eliminar permanentemente esta cuenta? Esta acción no se puede deshacer.")) {
      setUsers(users.map((u) => (u.id === userId ? { ...u, status: "deleted" as const } : u)));
      setSelectedUser(null);
      alert("Usuario eliminado permanentemente");
    }
  };

  const handleResolveReport = (reportId: number) => {
    setReports(reports.map((r) => (r.id === reportId ? { ...r, status: "resolved" as const } : r)));
    setSelectedReport(null);
    alert("Reporte resuelto");
  };

  const handleDismissReport = (reportId: number) => {
    setReports(reports.map((r) => (r.id === reportId ? { ...r, status: "dismissed" as const } : r)));
    setSelectedReport(null);
    alert("Reporte descartado");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-600 bg-green-100";
      case "suspended":
        return "text-orange-600 bg-orange-100";
      case "deleted":
        return "text-red-600 bg-red-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "resolved":
        return "text-green-600 bg-green-100";
      case "dismissed":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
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
        <h2 className="text-white text-xl">Panel de Administración</h2>
      </div>

      {/* Stats Cards */}
      <div className="p-6 grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-md">
          <Users className="w-8 h-8 text-blue-600 mb-2" />
          <p className="text-2xl font-bold text-[#4A5D3F]">{users.filter(u => u.status === "active").length}</p>
          <p className="text-sm text-[#6B7D5E]">Usuarios activos</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md">
          <AlertTriangle className="w-8 h-8 text-yellow-600 mb-2" />
          <p className="text-2xl font-bold text-[#4A5D3F]">{pendingReports.length}</p>
          <p className="text-sm text-[#6B7D5E]">Reportes pendientes</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md">
          <Ban className="w-8 h-8 text-orange-600 mb-2" />
          <p className="text-2xl font-bold text-[#4A5D3F]">{users.filter(u => u.status === "suspended").length}</p>
          <p className="text-sm text-[#6B7D5E]">Suspendidos</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6">
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("users")}
            className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "users"
                ? "bg-white text-[#4A5D3F] shadow-md"
                : "bg-white/50 text-white"
            }`}
          >
            Usuarios
          </button>
          <button
            onClick={() => setActiveTab("reports")}
            className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "reports"
                ? "bg-white text-[#4A5D3F] shadow-md"
                : "bg-white/50 text-white"
            }`}
          >
            Reportes
          </button>
        </div>

        {activeTab === "users" && (
          <div>
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7D5E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar usuarios..."
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white outline-none text-[#4A5D3F]"
              />
            </div>

            {/* Users List */}
            <div className="space-y-3">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className="bg-white rounded-xl p-4 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-[#4A5D3F] font-semibold">{user.name}</h3>
                      <p className="text-sm text-[#6B7D5E]">{user.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                      {user.status === "active" ? "Activo" : user.status === "suspended" ? "Suspendido" : "Eliminado"}
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-[#6B7D5E]">
                    <span>📅 {user.joinDate}</span>
                    <span>🛒 {user.orders} pedidos</span>
                    {user.violations > 0 && <span className="text-orange-600">⚠️ {user.violations} violaciones</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                onClick={() => setSelectedReport(report)}
                className="bg-white rounded-xl p-4 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-[#4A5D3F] font-semibold">{report.reason}</h3>
                    <p className="text-sm text-[#6B7D5E]">Reportado por: {report.reportedBy}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                    {report.status === "pending" ? "Pendiente" : report.status === "resolved" ? "Resuelto" : "Descartado"}
                  </span>
                </div>
                <p className="text-sm text-[#6B7D5E] mb-2">{report.details}</p>
                <div className="flex gap-4 text-xs text-[#6B7D5E]">
                  <span>📅 {report.date}</span>
                  <span className="capitalize">📝 {report.type}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <h3 className="text-[#4A5D3F] text-xl font-semibold mb-4">Detalles del Usuario</h3>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-[#6B7D5E] text-sm">Nombre</p>
                <p className="text-[#4A5D3F] font-medium">{selectedUser.name}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Email</p>
                <p className="text-[#4A5D3F] font-medium">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Estado</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedUser.status)}`}>
                  {selectedUser.status === "active" ? "Activo" : selectedUser.status === "suspended" ? "Suspendido" : "Eliminado"}
                </span>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Fecha de registro</p>
                <p className="text-[#4A5D3F] font-medium">{selectedUser.joinDate}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Pedidos realizados</p>
                <p className="text-[#4A5D3F] font-medium">{selectedUser.orders}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Violaciones</p>
                <p className={`font-medium ${selectedUser.violations > 0 ? "text-orange-600" : "text-green-600"}`}>
                  {selectedUser.violations}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {selectedUser.status === "active" && (
                <button
                  onClick={() => handleSuspendUser(selectedUser.id)}
                  className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Ban className="w-5 h-5" />
                  Suspender cuenta
                </button>
              )}

              {selectedUser.status === "suspended" && (
                <button
                  onClick={() => handleActivateUser(selectedUser.id)}
                  className="w-full py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Activar cuenta
                </button>
              )}

              {selectedUser.status !== "deleted" && (
                <button
                  onClick={() => handleDeleteUser(selectedUser.id)}
                  className="w-full py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-5 h-5" />
                  Eliminar permanentemente
                </button>
              )}

              <button
                onClick={() => setSelectedUser(null)}
                className="w-full py-3 border border-gray-300 rounded-lg font-medium text-[#6B7D5E] hover:bg-gray-50 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-[#4A5D3F] text-xl font-semibold mb-4">Detalles del Reporte</h3>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-[#6B7D5E] text-sm">Razón</p>
                <p className="text-[#4A5D3F] font-medium">{selectedReport.reason}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Reportado por</p>
                <p className="text-[#4A5D3F] font-medium">{selectedReport.reportedBy}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Tipo</p>
                <p className="text-[#4A5D3F] font-medium capitalize">{selectedReport.type}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Fecha</p>
                <p className="text-[#4A5D3F] font-medium">{selectedReport.date}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Detalles</p>
                <p className="text-[#4A5D3F]">{selectedReport.details}</p>
              </div>
              <div>
                <p className="text-[#6B7D5E] text-sm">Estado</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedReport.status)}`}>
                  {selectedReport.status === "pending" ? "Pendiente" : selectedReport.status === "resolved" ? "Resuelto" : "Descartado"}
                </span>
              </div>
            </div>

            {selectedReport.status === "pending" && (
              <div className="space-y-3">
                <button
                  onClick={() => handleResolveReport(selectedReport.id)}
                  className="w-full py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Marcar como resuelto
                </button>
                <button
                  onClick={() => handleDismissReport(selectedReport.id)}
                  className="w-full py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  Descartar reporte
                </button>
              </div>
            )}

            <button
              onClick={() => setSelectedReport(null)}
              className="w-full py-3 border border-gray-300 rounded-lg font-medium text-[#6B7D5E] hover:bg-gray-50 transition-colors mt-3"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
