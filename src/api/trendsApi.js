import api from "./axiosClient";

import {
    executeWithRetry
} from "../hooks/useRetryableApi";

export async function getTrends(
    year
) {

    return executeWithRetry(
        async () => {

            const response =
                await api.get(
                    `/api/portfolio/dashboard/trends?year=${year}`
                );

            return response.data;
        }
    );
}

export async function getAvailableYears() {

    return executeWithRetry(
        async () => {

            const response =
                await api.get(
                    "/api/portfolio/dashboard/years"
                );

            return response.data;
        }
    );
}