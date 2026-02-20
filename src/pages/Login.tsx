import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MapPin, Phone } from "lucide-react";
const logoCornu = "/logo-cornu.jpeg";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    if (error) {
      toast({
        title: "Error de autenticación",
        description: "Credenciales inválidas. Verifique su usuario y contraseña.",
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 items-center justify-center px-4">
        <Card className="w-full max-w-md border-border shadow-lg">
          <CardHeader className="space-y-4 text-center pb-2">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-lg bg-white border shadow">
              <img src={logoCornu} alt="Logo Ingenia" className="h-16 w-16 object-contain" style={{maxWidth:'100%',maxHeight:'100%'}} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Cornu Laboratorios S.A.
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Sistema de Gestión
              </p>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="usuario@cornu.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Footer corporativo */}
      <footer className="border-t border-border bg-card py-4">
        <div className="mx-auto flex max-w-md flex-col items-center gap-2 px-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3" />
            <span>Poniente 4 No.26, Orizaba, Ver.</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Phone className="h-3 w-3" />
              <span>272-725-1628</span>
            </div>
            <span>|</span>
            <span>271-111-9130</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
