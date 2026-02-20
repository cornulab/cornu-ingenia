import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, FlaskConical, ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";
import { getCotizacionesPorVencer } from "../lib/cotizaciones-api";

const roleLabels: Record<string, string> = {
  admin: "Administrador",
  quimico: "Químico",
  recepcionista: "Recepcionista",
};

export default function Dashboard() {
  const { user, role } = useAuth();
  const [porVencer, setPorVencer] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (role === "admin") {
      setLoading(true);
      getCotizacionesPorVencer()
        .then(setPorVencer)
        .finally(() => setLoading(false));
    }
  }, [role]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido, {user?.user_metadata?.full_name || user?.email}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rol Actual</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{roleLabels[role || ""] || "Sin rol"}</p>
          </CardContent>
        </Card>

        {role === "admin" && (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Gestión</CardTitle>
                <ClipboardList className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Acceso completo al sistema de gestión.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Cotizaciones por vencer (7 días)</CardTitle>
                <ClipboardList className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">
                  {loading ? '...' : porVencer ?? '-'}
                </p>
                <p className="text-xs text-muted-foreground">Cotizaciones que caducan en los próximos 7 días</p>
              </CardContent>
            </Card>
          </>
        )}

        {(role === "quimico" || role === "admin") && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Laboratorio</CardTitle>
              <FlaskConical className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Módulo de laboratorio disponible.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
