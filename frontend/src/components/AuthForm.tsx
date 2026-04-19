import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isLoggedIn, loginUser, registerUser } from "@/lib/auth";
import { toast } from "sonner";

interface AuthFormProps {
  mode?: "login" | "signup";
  redirectPath?: string;
  onSuccess?: () => void;
  showTabs?: boolean;
  showSwitchLink?: boolean;
  className?: string;
}

const AuthForm = ({
  mode = "login",
  redirectPath = "/",
  onSuccess,
  showTabs = false,
  showSwitchLink = true,
  className = "",
}: AuthFormProps) => {
  const [currentMode, setCurrentMode] = useState<"login" | "signup">(mode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentMode(mode);
  }, [mode]);

  useEffect(() => {
    if (isLoggedIn()) {
      onSuccess?.();
    }
  }, [onSuccess]);

  const isLoginMode = currentMode === "login";

  const switchLink = useMemo(() => {
    return {
      text: isLoginMode ? "Need an account?" : "Already have an account?",
      label: isLoginMode ? "Sign up" : "Log in",
      to: isLoginMode ? "/signup" : "/login",
    };
  }, [isLoginMode]);

  const resetFields = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSuccess = () => {
    resetFields();
    onSuccess?.();
    navigate(redirectPath, { replace: true });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email || !password || (!isLoginMode && !name)) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!isLoginMode && password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (!isLoginMode && password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isLoginMode) {
        await loginUser(email, password);
        toast.success("Logged in successfully.");
      } else {
        await registerUser(name, email, password);
        toast.success("Account created successfully.");
      }

      handleSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit} className={`space-y-5 ${className}`}>
      {!isLoginMode && (
        <div className="space-y-2">
          <Label htmlFor="auth-name">Full Name</Label>
          <Input
            id="auth-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="auth-email">Email</Label>
        <Input
          id="auth-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="auth-password">Password</Label>
        <Input
          id="auth-password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {isLoginMode && (
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              state={{ from: redirectPath }}
              className="text-sm font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        )}
      </div>

      {!isLoginMode && (
        <div className="space-y-2">
          <Label htmlFor="auth-confirm-password">Confirm Password</Label>
          <Input
            id="auth-confirm-password"
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>
      )}

      <Button type="submit" className="w-full gap-2" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Please wait..." : isLoginMode ? "Log In" : "Create Account"}
        {!isSubmitting && <ArrowRight className="h-4 w-4" />}
      </Button>

      {showSwitchLink && !showTabs && (
        <p className="text-center text-sm text-muted-foreground">
          {switchLink.text}{" "}
          <Link
            to={switchLink.to}
            state={{ from: redirectPath }}
            className="font-semibold text-primary hover:underline"
          >
            {switchLink.label}
          </Link>
        </p>
      )}
    </form>
  );

  if (!showTabs) {
    return formContent;
  }

  return (
    <Tabs
      value={currentMode}
      onValueChange={(value) => {
        setCurrentMode(value as "login" | "signup");
        setPassword("");
        setConfirmPassword("");
      }}
      className="w-full"
    >
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>

      <TabsContent value="login" className="pt-4">
        {currentMode === "login" ? formContent : null}
      </TabsContent>

      <TabsContent value="signup" className="pt-4">
        {currentMode === "signup" ? formContent : null}
      </TabsContent>
    </Tabs>
  );
};

export default AuthForm;
