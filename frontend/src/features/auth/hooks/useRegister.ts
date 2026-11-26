import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { OrgRegisterPayload } from "../types";
import { authService } from "../services/auth.service";

export function useRegister() {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (payload: OrgRegisterPayload) => authService.registerOrganization(payload),

        onSuccess: () => {
            navigate("/login", {replace: true, state: {registered: true}});
        }
    })
}