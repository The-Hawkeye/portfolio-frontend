import api from "./axiosClient";

// export async function loginApi(
//     request
// ) {

//     const response =
//         await api.post(
//             "/api/users/login",
//             request
//         );

//     return response.data;
// }

export async function loginApi(
    request
) {

    return new Promise(
        resolve => {

            setTimeout(() => {

                if (
                    request.email ===
                        "admin@test.com" &&
                    request.password ===
                        "password123"
                ) {

                    resolve({

                        success: true,

                        data: {

                            accessToken:
                                "dummy-jwt-token",

                            user: {

                                id: 1,

                                firstName:
                                    "Anubhav",

                                lastName:
                                    "Maurya",

                                email:
                                    "admin@test.com"
                            }
                        }
                    });

                } else {

                    throw new Error(
                        "Invalid Credentials"
                    );
                }

            }, 1000);
        }
    );
}

export async function registerApi(
    request
) {

    const response =
        await api.post(
            "/api/users/register",
            request
        );

    return response.data;
}

export async function logoutApi() {

    await api.post(
        "/api/users/logout"
    );
}

export async function refreshTokenApi() {

    const response =
        await api.post(
            "/api/users/refresh-token"
        );

    return response.data;
}