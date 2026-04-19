import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, Mail } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/components/Logo";
import { requestPasswordReset } from "@/lib/auth";
import { toast } from "sonner";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = useMemo(() => {
    return typeof location.state?.from === "string" ? location.state.from : "/";
  }, [location.state]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await requestPasswordReset(email);
      setInfoMessage(result.message);
      toast.success(result.message);

      if (result.resetPath) {
        navigate(result.resetPath, {
          replace: true,
          state: { from: redirectPath },
        });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.18),_transparent_36%),linear-gradient(135deg,_hsl(var(--background)),_hsl(var(--muted)/0.45))]">
      <div className="container mx-auto grid min-h-screen gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <section className="space-y-8">
          <Link to="/" className="inline-flex items-center gap-3 text-foreground transition-opacity hover:opacity-80">
            <Logo className="h-10 w-10" />
            <div>
              <p className="text-lg font-semibold">GoFood</p>
              <p className="text-sm text-muted-foreground">Account recovery</p>
            </div>
          </Link>

          <div className="max-w-xl space-y-5">
            <p className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
              Password recovery
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Reset access without creating a new account.
            </h1>
            <p className="text-lg text-muted-foreground">
              Enter the email tied to your GoFood account and we will create a short-lived reset link for you.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm backdrop-blur">
              <Mail className="mb-3 h-6 w-6 text-primary" />
              <h2 className="font-semibold">Email-based lookup</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We search by your account email before issuing a reset token.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm backdrop-blur">
              <KeyRound className="mb-3 h-6 w-6 text-primary" />
              <h2 className="font-semibold">Short-lived token</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Reset access is protected by a time-limited token stored in MongoDB.
              </p>
            </div>
          </div>
        </section>

        <section className="flex justify-center">
          <Card className="w-full max-w-md border-border/70 bg-card/90 shadow-xl backdrop-blur">
            <CardHeader className="space-y-2">
              <CardTitle className="text-3xl">Forgot Password</CardTitle>
              <CardDescription>
                Enter your email and continue to create a new password.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="forgot-email">Email</Label>
                  <Input
                    id="forgot-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Creating reset link..." : "Continue"}
                </Button>
              </form>

              {infoMessage && (
                <div className="rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
                  {infoMessage}
                </div>
              )}

              <p className="text-center text-sm text-muted-foreground">
                Remembered your password?{" "}
                <Link to="/login" state={{ from: redirectPath }} className="font-semibold text-primary hover:underline">
                  Back to login
                </Link>
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
