import { useLocation } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AuthForm from "@/components/AuthForm";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LoginModal = ({ open, onOpenChange }: LoginModalProps) => {
  const location = useLocation();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle>Sign in to continue</DialogTitle>
          <DialogDescription>
            Create your account or log in with the MongoDB-backed auth system.
          </DialogDescription>
        </DialogHeader>
        <AuthForm
          mode="login"
          redirectPath={location.pathname}
          onSuccess={() => onOpenChange(false)}
          showTabs
          showSwitchLink={false}
          className="pt-1"
        />
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;
