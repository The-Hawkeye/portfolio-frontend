import {
    Routes,
    Route
} from "react-router-dom";

import LoginPage from "../pages/LoginPage";

import RegisterPage from "../pages/RegisterPage";

import DashboardPage from "../pages/DashboardPage";

import ProtectedRoute
from "../components/layout/ProtectedRoute";

import AssetPage
from "../pages/AssetPage";

import InvestmentPage
from "../pages/InvestmentPage";

export default function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/login"
                element={<LoginPage />}
            />

            <Route
                path="/register"
                element={<RegisterPage />}
            />

            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/assets"
                element={
                    <ProtectedRoute>
                    <AssetPage />
                    </ProtectedRoute>
                }
            />

            <Route
                 path="/investments"
                element={
                     <ProtectedRoute>
                         <InvestmentPage />
                    </ProtectedRoute>
                 }
            />

        </Routes>
    );
}