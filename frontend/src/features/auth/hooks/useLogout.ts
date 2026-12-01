import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/useAuthStore";
import { authService } from "../services/auth.service";
import { useNavigate } from "react-router-dom";


export function useLogout() {
    const clearSession = useAuthStore((state) => state.clearSession);
    const navigate = useNavigate();
    const queryClient = useQueryClient() ;

    return useMutation({
        mutationFn: authService.logout,
        //onSettled runs after the mutation finishes, whether it succeeds or fails.
        onSettled: () => {
            clearSession();
            queryClient.clear(); // Removes all cached queries and mutations from TanStack Query
            navigate('/login', { replace: true });
        }
    });
}