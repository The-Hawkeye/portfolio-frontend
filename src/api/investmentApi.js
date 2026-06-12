import api from "./axiosClient";

import {
    executeWithRetry
} from "../hooks/useRetryableApi";

export async function getInvestments() {

    return executeWithRetry(
        async () => {

            const response =
                await api.get(
                    "/api/portfolio/investments"
                );

            return response.data;
        }
    );
}

export async function createInvestment(
    request
) {

    return executeWithRetry(
        async () => {

            const response =
                await api.post(
                    "/api/portfolio/investments",
                    request
                );

            return response.data;
        }
    );
}