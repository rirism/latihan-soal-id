import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

  const handleIILogin = async () => {
    setIsLoading(true);
    // Simulate Internet Identity login
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-b from-primary/5 to-background px-4 py-12">
      <div className="w-full max-w-md">
        <Card className="shadow-elevated">
          <CardHeader className="space-y-1 text-center pb-4">
            <div className="flex justify-center mb-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground text-2xl">
                📚
              </div>
            </div>
            <CardTitle className="font-display text-2xl">
              Masuk ke Akunmu
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Lanjutkan perjalanan belajarmu
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Internet Identity Login */}
            <Button
              className="w-full gap-2"
              size="lg"
              onClick={handleIILogin}
              disabled={isLoading}
              data-ocid="login.ii_button"
            >
              <span>🔐</span>
              {isLoading ? "Memuat..." : "Masuk dengan Internet Identity"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  atau masuk dengan email
                </span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-ocid="login.email_input"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    data-ocid="login.password_input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    data-ocid="login.toggle_password_button"
                  >
                    {showPassword ? <span>🙈</span> : <span>👁️</span>}
                  </button>
                </div>
              </div>
              <Button
                type="submit"
                variant="outline"
                className="w-full gap-2"
                disabled={isLoading}
                data-ocid="login.submit_button"
              >
                <span>👤</span> Masuk
              </Button>
            </form>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">Belum punya akun? </span>
              <button
                type="button"
                className="font-medium text-primary hover:underline"
                onClick={handleIILogin}
                data-ocid="login.register_link"
              >
                Daftar sekarang
              </button>
            </div>

            <a
              href="/"
              className="flex items-center justify-center gap-1 text-sm text-muted-foreground transition-smooth hover:text-primary"
              data-ocid="login.back_link"
            >
              <span>←</span> Kembali ke beranda
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
