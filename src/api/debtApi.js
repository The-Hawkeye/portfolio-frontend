import api from "./axiosClient";
import { executeWithRetry } from "../hooks/useRetryableApi";

export async function getDebts() {

    return executeWithRetry(async () => {

        const response =
            await api.get(
                "/api/portfolio/debts"
            );

        return response.data;
    });
}

export async function createDebt(
    request
) {

    return executeWithRetry(async () => {

        const response =
            await api.post(
                "/api/portfolio/debts",
                request
            );

        return response.data;
    });
}