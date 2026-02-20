import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { LayoutDashboard, UserCog, FlaskConical, ClipboardList, LogOut, Building2, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const { role, signOut, user } = useAuth();

  const navItems = [
    { title: "Dashboard", url: "/", icon: LayoutDashboard, roles: ["admin", "quimico", "recepcionista"] },
    { title: "Usuarios", url: "/usuarios", icon: UserCog, roles: ["admin"] },
    { title: "Configuración de Análisis", url: "/configuracion-analisis", icon: FlaskConical, roles: ["admin"] },
    { title: "Cotizaciones", url: "/cotizaciones", icon: ClipboardList, roles: ["admin", "quimico", "recepcionista"] },
    { title: "Registro de Pacientes", url: "/registro-paciente", icon: ClipboardList, roles: ["admin", "quimico", "recepcionista"] },
    { title: "Detalle de Registro", url: "/detalle-registro", icon: ClipboardList, roles: ["admin", "quimico", "recepcionista"] },
    { title: "Captura de Resultados", url: "/captura-resultados", icon: FlaskConical, roles: ["admin", "quimico"] },
    { title: "Corte de Caja", url: "/corte-caja", icon: ClipboardList, roles: ["admin"] },
    { title: "Auditoría", url: "/auditoria", icon: ClipboardList, roles: ["admin"] },
  ];

  const filteredItems = navItems.filter((item) => role && item.roles.includes(role));

  return (
    <Sidebar className="border-r-0">
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-sidebar-primary">
          <Building2 className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-sidebar-foreground">Cornu S.A.</h2>
          <p className="text-[10px] text-sidebar-foreground/60">Sistema de Gestión</p>
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-[10px] uppercase tracking-widest">
            Navegación
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4 space-y-3">
        <div className="text-[10px] text-sidebar-foreground/40 space-y-1">
          <div className="flex items-center gap-1">
            <MapPin className="h-2.5 w-2.5" />
            <span>Poniente 4 No.26, Orizaba, Ver.</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone className="h-2.5 w-2.5" />
            <span>272-725-1628 / 271-111-9130</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-sidebar-foreground truncate">
              {user?.user_metadata?.full_name || user?.email}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={signOut}
            className="h-8 w-8 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            title="Cerrar sesión"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
