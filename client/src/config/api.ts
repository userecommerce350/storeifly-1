
import axios, { AxiosHeaders } from "axios";
import { authClient } from "../auth";

export const NEON_FUNCTIONS_URL =
    import.meta.env.VITE_NEON_FUNCTIONS_URL ||
    import.meta.env.VITE_PUBLIC_API_URL;

const BASE_URL =
    import.meta.env.VITE_BASE_URL;

export const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

const isPublicReadRequest = (method?: string, url?: string) => {
    const path = url?.split("?")[0] || "";

    return (
        (!method || method.toLowerCase() === "get") &&
        (
            path.startsWith("/api/products") ||
            path.startsWith("/api/stores/slug/") ||
            path.startsWith("/api/stores/public/featured")
        )
    );
};

api.interceptors.request.use(
    async (config) => {
        const isPublic = isPublicReadRequest(
            config.method,
            config.url
        );

        // Route public reads to Neon Functions when configured.
        if (isPublic && NEON_FUNCTIONS_URL) {
            config.baseURL = NEON_FUNCTIONS_URL;
        }

        config.headers = AxiosHeaders.from(config.headers);

        // Public requests do not require authentication.
        if (isPublic) {
            config.headers.delete("Authorization");
            return config;
        }

        try {
            // Get the latest authenticated session.
            const sessionRes = await authClient.getSession();

            const token =
                sessionRes.data?.session?.token || null;

            if (token) {
                localStorage.setItem("storeifly_token", token);

                config.headers.set(
                    "Authorization",
                    `Bearer ${token}`
                );
            } else {
                localStorage.removeItem("storeifly_token");
                config.headers.delete("Authorization");
            }
        } catch (error) {
            console.error("Unable to retrieve authentication session:", error);

            localStorage.removeItem("storeifly_token");
            config.headers.delete("Authorization");
        }

        // Let the browser set the multipart boundary for FormData.
        if (config.data instanceof FormData) {
            config.headers.delete("Content-Type");
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
