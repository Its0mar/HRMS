import { apiClient } from "../../../lib/apiClient";
import { API_ROUTES } from "../../../lib/apiRoutes";
import type { LoginCredentials, LoginResponse, OrgRegisterPayload, OrgRegisterResponse } from "../types";


export const authService = {
    login: async (credentials: LoginCredentials) => {
        const response = await apiClient.post<LoginResponse>(
            API_ROUTES.AUTH.LOGIN,
            credentials
        );
        return response.data;
    },

    registerOrganization: async (organizationData: OrgRegisterPayload) => {
        const response = await apiClient.post<OrgRegisterResponse>(
            API_ROUTES.ORGANIZATIONS.REGISTER,
            organizationData
        );
        return response.data;   
    }
};