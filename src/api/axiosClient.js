import axios from "axios";

import {
    getAccessToken,
    setAccessToken,
    clearAccessToken
} from "../auth/tokenStorage";

const  api = axios.create({
    baseURL: "http://localhost:8080",
    withCredentials: true
});

let refreshPromise = null;

api.interceptors.request.use(
    config => {

        const token =
            getAccessToken();

        if (token) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    }
);

api.interceptors.response.use(
    response => response,

    async error => {

        const originalRequest =
            error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            try {

                if (!refreshPromise) {

                    refreshPromise =
                        api.post(
                            "/api/users/refresh-token"
                        );
                }

                const refreshResponse =
                    await refreshPromise;

                refreshPromise = null;

                const newToken =
                    refreshResponse.data
                        .data.accessToken;

                setAccessToken(
                    newToken
                );

                originalRequest.headers.Authorization =
                    `Bearer ${newToken}`;

                return api(
                    originalRequest
                );

            } catch (refreshError) {

                clearAccessToken();

                window.location.href =
                    "/login";

                return Promise.reject(
                    refreshError
                );
            }
        }

        return Promise.reject(error);
    }
);

export default api;