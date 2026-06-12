export async function executeWithRetry(
    apiCall,
    retries = 2
) {

    let currentRetry = 0;

    while (
        currentRetry <= retries
    ) {

        try {

            return await apiCall();

        } catch (error) {

            const status =
                error.response?.status;

            if (
                status !== 500 ||
                currentRetry === retries
            ) {

                throw error;
            }

            currentRetry++;
        }
    }
}