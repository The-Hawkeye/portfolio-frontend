import {
    Box,
    Paper,
    Typography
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

    const handleLogin =
        async request => {

            try {

                setLoading(true);

                const response =
                    await loginApi(
                        request
                    );

                login(
                    response
                        .data
                        .accessToken
                );

                toast.success(
                    "Login successful"
                );

                navigate("/");

            } catch {

                toast.error(
                    "Invalid credentials"
                );

            } finally {

                setLoading(
                    false
                );
            }
        };

    return (

        <Box
            sx={{
                height:
                    "100vh",
                display:
                    "flex",
                justifyContent:
                    "center",
                alignItems:
                    "center"
            }}
        >

            <Paper
                sx={{
                    p: 4,
                    width: 400
                }}
            >

                <Typography
                    variant="h5"
                    gutterBottom
                >
                    Login
                </Typography>

                <LoginForm
                    onSubmit={
                        handleLogin
                    }
                    loading={
                        loading
                    }
                />

            </Paper>

        </Box>
    );
}