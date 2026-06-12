import {
    Box,
    Button,
    Typography
} from "@mui/material";

import {
    useEffect,
    useState
} from "react";

import AppLayout
from "../components/layout/AppLayout";

import DataTable
from "../components/common/DataTable";

import {
    getInvestments
} from "../api/investmentApi";

export default function InvestmentPage() {

    const [
        investments,
        setInvestments
    ] = useState([]);

    useEffect(() => {

        loadInvestments();

    }, []);

    async function loadInvestments() {

        const response =
            await getInvestments();

        setInvestments(
            response.data
        );
    }

    const columns = [

        {
            field:
                "investmentName",

            headerName:
                "Name"
        },

        {
            field:
                "investmentType",

            headerName:
                "Type"
        },

        {
            field:
                "currentValue",

            headerName:
                "Value"
        },

        {
            field:
                "investmentDate",

            headerName:
                "Investment Date"
        }
    ];

    return (

        <AppLayout>

            <Box
                sx={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    mb: 3
                }}
            >

                <Typography
                    variant="h4"
                >
                    Investments
                </Typography>

                <Button
                    variant="contained"
                >
                    Add Investment
                </Button>

            </Box>

            <DataTable
                columns={
                    columns
                }
                rows={
                    investments
                }
            />

        </AppLayout>

    );
}