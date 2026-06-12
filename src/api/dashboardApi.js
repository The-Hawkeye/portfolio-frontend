import api from "./axiosClient";
import { executeWithRetry } from "../hooks/useRetryableApi";

export async function getDashboard() {

    return executeWithRetry(
        async () => {

            const response =
                await api.get(
                    "/api/portfolio/dashboard"
                );

            return response.data;
        }
    );
}