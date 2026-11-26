import { useMutation } from "@tanstack/react-query";
import type { ChangePasswordPayload } from "../types";
import { authService } from "../services/auth.service";

interface UseChangePasswordOptions {
  onSuccess?: () => void;
}


export function useChangePassword(options?: UseChangePasswordOptions) {
    return useMutation({
        mutationFn : (payLoad: ChangePasswordPayload) => authService.changePassword(payLoad),
        onSuccess: () => {
            options?.onSuccess?.();
        }
    })
} 