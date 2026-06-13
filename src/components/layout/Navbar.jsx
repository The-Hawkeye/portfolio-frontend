import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from "@mui/material";

import {
    useNavigate
} from "react-router-dom";

import {
    logoutApi
} from "../../api/authApi";

import {
    useAuth
} from "../../auth/useAuth";

export default function Navbar() {

    const navigate =
        useNavigate();

    const {
        logout
    } = useAuth();

    async function handleLogout() {

        try {

            await logoutApi();

        } finally {

            logout();

            navigate(
                "/login"
            );
        }
    }

    return (

        <AppBar
            position="static"
            color="inherit"
            elevation={1}
        >

            <Toolbar>

                <Typography
                    variant="h6"
                >
                    WealthTracker
                </Typography>

                <Box
                    sx={{
                        flexGrow: 1
                    }}
                />

                <Button
                    color="error"
                    variant="outlined"
                    onClick={
                        handleLogout
                    }
                >
                    Logout
                </Button>

            </Toolbar>

        </AppBar>
    );
}