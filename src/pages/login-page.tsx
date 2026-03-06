import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { refreshToken } from "@/features/auth/api/refresh.api";
import { ROUTES } from "@/shared/constants/routes";
import { LoginForm } from "@/features/auth/components/login-form";

export function LoginPage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        refreshToken()
            .then(() => {
                navigate(ROUTES.ROOT, { replace: true });
            })
            .catch(() => {
                setIsLoading(false);
            });
    }, [navigate]);

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-secondary">
                <p className="text-sm text-muted-foreground">Loading...</p>
            </div>
        );
    }

    return <LoginForm />;
}
