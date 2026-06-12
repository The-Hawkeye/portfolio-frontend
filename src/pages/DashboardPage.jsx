import {
    useEffect,
    useState
} from "react";

import {
    Grid,
    Paper,
    Typography,
    Box
} from "@mui/material";

import AppLayout
from "../components/layout/AppLayout";

import MetricCard
from "../components/cards/MetricCard";

import NetWorthCard
from "../components/cards/NetWorthCard";

import NetWorthChart
from "../components/charts/NetWorthChart";

import {
    getDashboard
} from "../api/dashboardApi";

import {
    toast
} from "react-toastify";

export default function DashboardPage() {

    const [
        dashboard,
        setDashboard
    ] = useState(null);

    const [
        loading,
        setLoading
    ] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            // const response =
            //     await getDashboard();

            // setDashboard(
            //     response.data
            // );


            // Mock Data
            setDashboard({

    totalAssets: 800000,

    totalInvestments: 500000,

    totalDebts: 150000,

    totalInsuranceCoverage: 10000000,

    netWorth: 1150000,

    netWorthTrend: [

        {
            month: "JAN",
            value: 900000
        },

        {
            month: "FEB",
            value: 950000
        },

        {
            month: "MAR",
            value: 1000000
        },

        {
            month: "APR",
            value: 1050000
        },

        {
            month: "MAY",
            value: 1100000
        },

        {
            month: "JUN",
            value: 1150000
        }
    ]
});

        } catch {

            toast.error(
                "Failed to load dashboard"
            );

        } finally {

            setLoading(false);
        }
    }

    if (
        loading
    ) {

        return (
            <AppLayout>
                Loading...
            </AppLayout>
        );
    }

    return (

        <AppLayout>

            <Typography
                variant="h4"
                gutterBottom
            >
                Dashboard
            </Typography>

            <Grid
                container
                spacing={3}
            >

                <Grid
                    size={{
                        xs: 12,
                        md: 4
                    }}
                >

                    <NetWorthCard
                        value={
                            dashboard.netWorth
                        }
                    />

                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 4
                    }}
                >

                    <MetricCard
                        title="Assets"
                        value={
                            dashboard.totalAssets
                        }
                    />

                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 4
                    }}
                >

                    <MetricCard
                        title="Investments"
                        value={
                            dashboard.totalInvestments
                        }
                    />

                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 4
                    }}
                >

                    <MetricCard
                        title="Debts"
                        value={
                            dashboard.totalDebts
                        }
                    />

                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 4
                    }}
                >

                    <MetricCard
                        title="Insurance Coverage"
                        value={
                            dashboard.totalInsuranceCoverage
                        }
                    />

                </Grid>

            </Grid>

            <Box
                sx={{
                    mt: 4
                }}
            >

                <Paper
                    sx={{
                        p: 3
                    }}
                >

                    <Typography
                        variant="h6"
                        gutterBottom
                    >
                        Net Worth Trend
                    </Typography>

                    <NetWorthChart
                        data={
                            dashboard
                                .netWorthTrend
                        }
                    />

                </Paper>

            </Box>

        </AppLayout>
    );
}