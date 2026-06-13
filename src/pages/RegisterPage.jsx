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

import RegisterForm
    from "../components/forms/RegisterForm";

import HeroSection
    from "../components/common/HeroSection";

import {
    registerApi
} from "../api/authApi";

export default function RegisterPage() {

    const navigate =
        useNavigate();

    const [
        loading,
        setLoading
    ] = useState(false);

    async function handleRegister(
        request
    ) {

        try {

            setLoading(true);

            await registerApi(
                request
            );

            toast.success(
                "Registration Successful"
            );

            navigate(
                "/login"
            );

        } catch {

            toast.error(
                "Registration Failed"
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
                        width: 500,
                        padding: 4
                    }}
                >

                    <Typography
                        variant="h4"
                        fontWeight={700}
                        gutterBottom
                    >
                        Create Account
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            mb: 4
                        }}
                    >
                        Start tracking your
                        portfolio today
                    </Typography>

                    <RegisterForm
                        onSubmit={
                            handleRegister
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
                        Already have an account?

                        <Link
                            component="button"
                            underline="hover"
                            sx={{
                                ml: 1
                            }}
                            onClick={() =>
                                navigate(
                                    "/login"
                                )
                            }
                        >
                            Login
                        </Link>

                    </Typography>

                </Paper>

            </Box>

        </Box>
    );
}