import axios from "axios";
import keycloak from "../keycloak";

const apiClient = axios.create({
    baseURL: "http://localhost:8080/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
});

// Runs before every API request
apiClient.interceptors.request.use(
    async (config) => {
        if (!keycloak.authenticated) {
            throw new Error("User is not authenticated");
        }

        // Refresh token if it expires within 30 seconds
        await keycloak.updateToken(30);

        config.headers.Authorization = `Bearer ${keycloak.token}`;

        return config;
    },
    (error) => Promise.reject(error)
);

export default apiClient;
