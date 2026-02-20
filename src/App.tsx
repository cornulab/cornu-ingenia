import ValidarQR from "./pages/ValidarQR";
import Recepcion from "./pages/Recepcion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Login from "./pages/Login";
import ChangePassword from "./pages/ChangePassword";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import AppLayout from "./components/AppLayout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { user, role, mustChangePassword, loading } = useAuth();

  if (loading) return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (mustChangePassword) return <Navigate to="/cambiar-password" replace />;
  if (allowedRoles && role && !allowedRoles.includes(role)) return <Navigate to="/" replace />;

  return <AppLayout>{children}</AppLayout>;
}

function AuthRoute({ children }: { children: React.ReactNode }) {
  const { user, mustChangePassword, loading } = useAuth();

  if (loading) return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Cargando...</div>;
  if (user && mustChangePassword) return <Navigate to="/cambiar-password" replace />;
  if (user) return <Navigate to="/" replace />;

  return <>{children}</>;
}

function PasswordRoute({ children }: { children: React.ReactNode }) {
  const { user, mustChangePassword, loading } = useAuth();

  if (loading) return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!mustChangePassword) return <Navigate to="/" replace />;

  return <>{children}</>;
}


import Auditoria from "./pages/Auditoria";
import CorteCaja from "./pages/CorteCaja";
import CapturaResultados from "./pages/CapturaResultados";
import ConfiguracionAnalisis from "./pages/ConfiguracionAnalisis";
import Cotizaciones from "./pages/Cotizaciones";
import RegistroPaciente from "./pages/RegistroPaciente";
import DetalleRegistro from "./pages/DetalleRegistro";
import DescargaPDFQR from "./pages/DescargaPDFQR";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
            <Route path="/cambiar-password" element={<PasswordRoute><ChangePassword /></PasswordRoute>} />
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/usuarios" element={<ProtectedRoute allowedRoles={["admin"]}><UserManagement /></ProtectedRoute>} />
            <Route path="/auditoria" element={<ProtectedRoute allowedRoles={["admin"]}><Auditoria /></ProtectedRoute>} />
            <Route path="/corte-caja" element={<ProtectedRoute allowedRoles={["admin"]}><CorteCaja /></ProtectedRoute>} />
            <Route path="/captura-resultados" element={<ProtectedRoute allowedRoles={["admin","quimico"]}><CapturaResultados /></ProtectedRoute>} />
            <Route path="/configuracion-analisis" element={<ProtectedRoute allowedRoles={["admin"]}><ConfiguracionAnalisis /></ProtectedRoute>} />
            <Route path="/cotizaciones" element={<ProtectedRoute><Cotizaciones /></ProtectedRoute>} />
            <Route path="/registro-paciente" element={<ProtectedRoute allowedRoles={["admin","recepcionista","quimico"]}><RegistroPaciente /></ProtectedRoute>} />
            <Route path="/detalle-registro" element={<ProtectedRoute allowedRoles={["admin","recepcionista","quimico"]}><DetalleRegistro /></ProtectedRoute>} />
            <Route path="/descarga-qr" element={<DescargaPDFQR />} />
            <Route path="/validar-qr" element={<ValidarQR />} />
            <Route path="/recepcion" element={<ProtectedRoute allowedRoles={["admin","recepcionista"]}><Recepcion /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
