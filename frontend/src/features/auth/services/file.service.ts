import { apiClient } from "../../../lib/apiClient";
import { API_ROUTES } from "../../../lib/apiRoutes";


export interface UploadImageResponse {
    url: string;
}

export const fileService = {
    uploadImage: async (file: File, folder: string = "organizations") :
        Promise<UploadImageResponse> => {
            const formData = new FormData();
            formData.append("file", file);

            const response = await apiClient.post<UploadImageResponse>(
                `${API_ROUTES.FILES.UPLOAD_IMAGE}?folder=${encodeURIComponent(folder)}`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                }
                }
            );

            return response.data;
        } 
}