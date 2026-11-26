export const API_ROUTES = {
  BASE: "https://localhost:7003/api/v1",
  AUTH: {
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
    CHANGE_PASSWORD: "/auth/change-password",
  },
  ORGANIZATIONS: {
    REGISTER: "/organizations", 
  },
  FILES: {
    UPLOAD_IMAGE: "/files/upload-image",
  }
};