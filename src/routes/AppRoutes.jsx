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

import TrendsPage
from "../pages/TrendsPage";

import DebtPage
from "../pages/DebtPage";

import InsurancePage
from "../pages/InsurancePage";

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

            <Route
                path="/trends"
                element={
                    <ProtectedRoute>
                        <TrendsPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/debts"
                element={
                    <ProtectedRoute>
                        <DebtPage />
                    </ProtectedRoute>
            }
            />

            <Route
                path="/insurance"
                element={
                    <ProtectedRoute>
                        <InsurancePage />
                    </ProtectedRoute>
                }
            />

        </Routes>
    );
}