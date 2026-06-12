import api from "./axiosClient";
import { executeWithRetry } from "../hooks/useRetryableApi";

export async function getAssets() {

    return executeWithRetry(
        async () => {

            const response =
                await api.get(
                    "/api/portfolio/assets"
                );

            return response.data;
        }
    );
}

export async function createAsset(
    request
) {

    return executeWithRetry(
        async () => {

            const response =
                await api.post(
                    "/api/portfolio/assets",
                    request
                );

            return response.data;
        }
    );
}