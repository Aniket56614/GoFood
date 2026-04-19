import { useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, UtensilsCrossed } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/Logo";
import { isLoggedIn } from "@/lib/auth";
import AuthForm from "@/components/AuthForm";

interface AuthPageProps {
  mode: "login" | "signup";
}

const AuthPage = ({ mode }: AuthPageProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = useMemo(() => {
    return typeof location.state?.from === "string" ? location.state.from : "/";
  }, [location.state]);

  useEffect(() => {
    if (isLoggedIn()) {
      navigate(redirectPath, { replace: true });
    }
  }, [navigate, redirectPath]);

  const isLoginMode = mode === "login";

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.22),_transparent_36%),linear-gradient(135deg,_hsl(var(--background)),_hsl(var(--muted)/0.55))]">
      <div className="container mx-auto grid min-h-screen gap-10 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="space-y-8">
          <Link to="/" className="inline-flex items-center gap-3 text-foreground transition-opacity hover:opacity-80">
            <Logo className="h-10 w-10" />
            <div>
              <p className="text-lg font-semibold">GoFood</p>
              <p className="text-sm text-muted-foreground">Fresh meals, fast delivery</p>
            </div>
          </Link>

          <div className="max-w-xl space-y-5">
            <p className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
              MongoDB-backed customer accounts
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              {isLoginMode ? "Welcome back to your next order." : "Create your GoFood account in minutes."}
            </h1>
            <p className="text-lg text-muted-foreground">
              {isLoginMode
                ? "Sign in to check past orders, place checkout-protected orders, and keep your profile synced across sessions."
                : "Sign up once and your account details stay stored in MongoDB, ready whenever you come back."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm backdrop-blur">
              <UtensilsCrossed className="mb-3 h-6 w-6 text-primary" />
              <h2 className="font-semibold">Saved order history</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your orders are linked to your account instead of staying only on one browser.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm backdrop-blur">
              <ShieldCheck className="mb-3 h-6 w-6 text-primary" />
              <h2 className="font-semibold">Secure sign-in flow</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Login now uses a signed session token issued by your backend after MongoDB verification.
              </p>
            </div>
          </div>
        </section>

        <section className="flex justify-center">
          <Card className="w-full max-w-md border-border/70 bg-card/90 shadow-xl backdrop-blur">
            <CardHeader className="space-y-2">
              <CardTitle className="text-3xl">
                {isLoginMode ? "Log in" : "Create account"}
              </CardTitle>
              <CardDescription>
                {isLoginMode
                  ? "Use your email and password to continue."
                  : "Start ordering with your own account."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AuthForm mode={mode} redirectPath={redirectPath} />
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default AuthPage;
