import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import {
    BrowserRouter
} from "react-router-dom";

import {
    ThemeProvider
} from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";

import theme from "./theme/theme";

import {
    AuthProvider
} from "./auth/AuthProvider";

import {
    ToastContainer
} from "react-toastify";


ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <React.StrictMode>

        <ThemeProvider theme={theme}>

            <CssBaseline />

            <BrowserRouter>

                <AuthProvider>

                    <ToastContainer
                        position="top-right"
                        autoClose={5000}
                        />

                    <App />

                </AuthProvider>

            </BrowserRouter>

        </ThemeProvider>

    </React.StrictMode>
);