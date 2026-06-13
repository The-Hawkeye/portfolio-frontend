import {
    Box,
    Paper,
    Typography,
    Link
} from "@mui/material";

import {
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    toast
} from "react-toastify";

import LoginForm
    from "../components/forms/LoginForm";

import HeroSection
    from "../components/common/HeroSection";

import {
    loginApi
} from "../api/authApi";

import {
    useAuth
} from "../auth/useAuth";

export default function LoginPage() {

    const navigate =
        useNavigate();

    const {
        login
    } = useAuth();

    const [
        loading,
        setLoading
    ] = useState(false);

    async function handleLogin(
        request
    ) {

        try {

            setLoading(true);

            const response =
                await loginApi(
                    request
                );

            login(
                response.data.accessToken
            );

            toast.success(
                "Login Successful"
            );

            navigate("/");

        } catch {

            toast.error(
                "Invalid Credentials"
            );

        } finally {

            setLoading(false);
        }
    }

    return (

        <Box
            sx={{
                display: "flex",
                height: "100vh"
            }}
        >

            <HeroSection />

            <Box
                sx={{
                    flex: 1,

                    display: "flex",

                    justifyContent:
                        "center",

                    alignItems:
                        "center",

                    backgroundColor:
                        "#ffffff"
                }}
            >

                <Paper
                    elevation={0}
                    sx={{
                        width: 420,
                        padding: 4
                    }}
                >

                    <Typography
                        variant="h4"
                        fontWeight={700}
                        gutterBottom
                    >
                        Welcome Back
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            mb: 4
                        }}
                    >
                        Sign in to continue
                    </Typography>

                    <LoginForm
                        onSubmit={
                            handleLogin
                        }
                        loading={
                            loading
                        }
                    />

                    <Typography
                        sx={{
                            mt: 3,
                            textAlign:
                                "center"
                        }}
                    >
                        Don't have an account?

                        <Link
                            component="button"
                            underline="hover"
                            sx={{
                                ml: 1
                            }}
                            onClick={() =>
                                navigate(
                                    "/register"
                                )
                            }
                        >
                            Register
                        </Link>

                    </Typography>

                </Paper>

            </Box>

        </Box>
    );
}