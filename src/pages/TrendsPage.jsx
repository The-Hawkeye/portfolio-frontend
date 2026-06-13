import {

    Box,
    MenuItem,
    Paper,
    Select,
    Typography

} from "@mui/material";

import {
    useEffect,
    useState
} from "react";

import AppLayout
from "../components/layout/AppLayout";

import TrendChart
from "../components/charts/TrendChart";

import {
    getAvailableYears,
    getTrends
} from "../api/trendsApi";

export default function TrendsPage() {

    const [
        years,
        setYears
    ] = useState([]);

    const [
        selectedYear,
        setSelectedYear
    ] = useState("");

    const [
        trends,
        setTrends
    ] = useState(null);

    useEffect(() => {

        loadYears();

    }, []);

    useEffect(() => {

        if (
            selectedYear
        ) {

            loadTrends(
                selectedYear
            );
        }

    }, [selectedYear]);

    async function loadYears() {

        const response =
            await getAvailableYears();

        const availableYears =
            response.data;

        setYears(
            availableYears
        );

        if (
            availableYears.length
        ) {

            setSelectedYear(
                availableYears[0]
            );
        }
    }

    async function loadTrends(
        year
    ) {

        const response =
            await getTrends(
                year
            );

        setTrends(
            response.data
        );
    }

    return (

        <AppLayout>

            <Typography
                variant="h4"
                gutterBottom
            >
                Trends
            </Typography>

            <Box
                sx={{
                    mb: 3
                }}
            >

                <Select
                    value={
                        selectedYear
                    }
                    onChange={
                        e =>
                            setSelectedYear(
                                e.target.value
                            )
                    }
                >

                    {
                        years.map(
                            year => (

                                <MenuItem
                                    key={year}
                                    value={year}
                                >

                                    {year}

                                </MenuItem>

                            )
                        )
                    }

                </Select>

            </Box>

            {
                trends && (

                    <>

                        <Paper
                            sx={{
                                p: 3,
                                mb: 3
                            }}
                        >

                            <Typography
                                variant="h6"
                            >
                                Net Worth Trend
                            </Typography>

                            <TrendChart
                                data={
                                    trends.netWorthTrend
                                }
                            />

                        </Paper>

                        <Paper
                            sx={{
                                p: 3,
                                mb: 3
                            }}
                        >

                            <Typography
                                variant="h6"
                            >
                                Asset Trend
                            </Typography>

                            <TrendChart
                                data={
                                    trends.assetTrend
                                }
                            />

                        </Paper>

                        <Paper
                            sx={{
                                p: 3,
                                mb: 3
                            }}
                        >

                            <Typography
                                variant="h6"
                            >
                                Investment Trend
                            </Typography>

                            <TrendChart
                                data={
                                    trends.investmentTrend
                                }
                            />

                        </Paper>

                        <Paper
                            sx={{
                                p: 3,
                                mb: 3
                            }}
                        >

                            <Typography
                                variant="h6"
                            >
                                Debt Trend
                            </Typography>

                            <TrendChart
                                data={
                                    trends.debtTrend
                                }
                            />

                        </Paper>

                        <Paper
                            sx={{
                                p: 3
                            }}
                        >

                            <Typography
                                variant="h6"
                            >
                                Insurance Trend
                            </Typography>

                            <TrendChart
                                data={
                                    trends.insuranceTrend
                                }
                            />

                        </Paper>

                    </>
                )
            }

        </AppLayout>
    );
}