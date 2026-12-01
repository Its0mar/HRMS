import { apiClient } from "../../../lib/apiClient";
import { API_ROUTES } from "../../../lib/apiRoutes";
import type { ChangePasswordPayload, ChangePasswordResponse, LoginCredentials, LoginResponse, OrgRegisterPayload, OrgRegisterResponse } from "../types";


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
    },

    changePassword: async (payload: ChangePasswordPayload) : Promise<ChangePasswordResponse> => {
        const response = await apiClient.post<ChangePasswordResponse>(
            API_ROUTES.AUTH.CHANGE_PASSWORD,
            payload
        );
        return response.data;
    },

    logout: async() : Promise<void> => {
        await apiClient.post(API_ROUTES.AUTH.LOGOUT);
    }
};