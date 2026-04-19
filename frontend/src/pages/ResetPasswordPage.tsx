import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ShieldCheck, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/components/Logo";
import { resetPassword } from "@/lib/auth";
import { toast } from "sonner";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const token = searchParams.get("token") ?? "";
  const email = searchParams.get("email") ?? "";

  const redirectPath = useMemo(() => {
    return typeof location.state?.from === "string" ? location.state.from : "/";
  }, [location.state]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email || !token) {
      toast.error("This reset link is incomplete. Please request a new one.");
      return;
    }

    if (!password || !confirmPassword) {
      toast.error("Please fill in both password fields.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await resetPassword(email, token, password);
      toast.success("Password updated successfully.");
      navigate(redirectPath, { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.18),_transparent_38%),linear-gradient(135deg,_hsl(var(--background)),_hsl(var(--muted)/0.4))]">
      <div className="container mx-auto grid min-h-screen gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <section className="space-y-8">
          <Link to="/" className="inline-flex items-center gap-3 text-foreground transition-opacity hover:opacity-80">
            <Logo className="h-10 w-10" />
            <div>
              <p className="text-lg font-semibold">GoFood</p>
              <p className="text-sm text-muted-foreground">Secure password reset</p>
            </div>
          </Link>

          <div className="max-w-xl space-y-5">
            <p className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
              New password setup
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Set a fresh password and get back in.
            </h1>
            <p className="text-lg text-muted-foreground">
              Your reset link is verified against MongoDB before your new password is saved.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm backdrop-blur">
              <ShieldCheck className="mb-3 h-6 w-6 text-primary" />
              <h2 className="font-semibold">Protected reset</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Only a valid, unexpired reset token can change the password.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm backdrop-blur">
              <Sparkles className="mb-3 h-6 w-6 text-primary" />
              <h2 className="font-semibold">Automatic sign-in</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                After reset, you are signed back into the app with your updated account.
              </p>
            </div>
          </div>
        </section>

        <section className="flex justify-center">
          <Card className="w-full max-w-md border-border/70 bg-card/90 shadow-xl backdrop-blur">
            <CardHeader className="space-y-2">
              <CardTitle className="text-3xl">Reset Password</CardTitle>
              <CardDescription>
                {email ? `Create a new password for ${email}.` : "Request a new reset link if this one is incomplete."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {!email || !token ? (
                <div className="space-y-4">
                  <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                    This reset link is missing the required token or email.
                  </div>
                  <Link to="/forgot-password" state={{ from: redirectPath }}>
                    <Button className="w-full">Request New Reset Link</Button>
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="reset-password">New Password</Label>
                    <Input
                      id="reset-password"
                      type="password"
                      placeholder="Enter your new password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reset-confirm-password">Confirm Password</Label>
                    <Input
                      id="reset-confirm-password"
                      type="password"
                      placeholder="Confirm your new password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Updating password..." : "Save New Password"}
                  </Button>
                </form>
              )}

              <p className="text-center text-sm text-muted-foreground">
                Need to start over?{" "}
                <Link to="/forgot-password" state={{ from: redirectPath }} className="font-semibold text-primary hover:underline">
                  Request another reset link
                </Link>
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
