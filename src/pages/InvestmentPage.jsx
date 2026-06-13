import {
    Box,
    Button,
    Typography
} from "@mui/material";

import {
    useState
} from "react";

import {
    useForm
} from "react-hook-form";

import AppLayout
    from "../components/layout/AppLayout";

import DataTable
    from "../components/common/DataTable";

import FormDialog
    from "../components/common/FormDialog";

import InvestmentForm
    from "../components/forms/InvestmentForm";

import {
    investmentMock
} from "../mock/investmentMock";

export default function InvestmentPage() {

    const [
        investments,
        setInvestments
    ] = useState(
        investmentMock
    );

    const [
        open,
        setOpen
    ] = useState(false);

    const {
        register,
        handleSubmit,
        reset
    } = useForm();

    const columns = [

        {
            field: "investmentName",
            headerName: "Investment Name"
        },

        {
            field: "investmentType",
            headerName: "Investment Type"
        },

        {
            field: "currentValue",
            headerName: "Current Value"
        },

        {
            field: "investmentDate",
            headerName: "Investment Date"
        }
    ];

    function handleCreate(
        data
    ) {

        const newInvestment = {

            id: Date.now(),

            ...data
        };

        setInvestments(
            previous => [

                ...previous,

                newInvestment
            ]
        );

        reset();

        setOpen(false);
    }

    return (

        <AppLayout>

            <Box
                sx={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    alignItems:
                        "center",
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
                    onClick={() =>
                        setOpen(true)
                    }
                >
                    Add Investment
                </Button>

            </Box>

            <DataTable
                columns={columns}
                rows={investments}
            />

            <FormDialog
                open={open}
                title="Add Investment"
                onClose={() =>
                    setOpen(false)
                }
                onSave={
                    handleSubmit(
                        handleCreate
                    )
                }
            >

                <InvestmentForm
                    register={register}
                />

            </FormDialog>

        </AppLayout>
    );
}