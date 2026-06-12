import {
    Box,
    Paper,
    Typography
} from "@mui/material";

import {
    useNavigate
} from "react-router-dom";

import {
    toast
} from "react-toastify";

import {
    useState
} from "react";

import RegisterForm
from "../components/forms/RegisterForm";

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

    const handleRegister =
        async request => {

            try {

                setLoading(true);

                await registerApi(
                    request
                );

                toast.success(
                    "Registration successful"
                );

                navigate(
                    "/login"
                );

            } catch {

                toast.error(
                    "Registration failed"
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
                    width: 500
                }}
            >

                <Typography
                    variant="h5"
                    gutterBottom
                >
                    Register
                </Typography>

                <RegisterForm
                    onSubmit={
                        handleRegister
                    }
                    loading={
                        loading
                    }
                />

            </Paper>

        </Box>
    );
}