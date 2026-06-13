import api from "./axiosClient";
import { executeWithRetry } from "../hooks/useRetryableApi";

export async function getInsurances() {

    return executeWithRetry(async () => {

        const response =
            await api.get(
                "/api/portfolio/insurances"
            );

        return response.data;
    });
}

export async function createInsurance(
    request
) {

    return executeWithRetry(async () => {

        const response =
            await api.post(
                "/api/portfolio/insurances",
                request
            );

        return response.data;
    });
}