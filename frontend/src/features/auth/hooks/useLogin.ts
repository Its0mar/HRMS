import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/useAuthStore";
import { useMutation } from "@tanstack/react-query";
import type { LoginCredentials } from "../types";
import { authService } from "../services/auth.service";


export function useLogin() {
    const navigate = useNavigate();
    const setSession = useAuthStore((state) => state.setSession);

    return useMutation({
        mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
        onSuccess: (data) => {
            setSession(data.user, data.accessToken);
            navigate('/dashboard', { replace: true });
        }
    })
}