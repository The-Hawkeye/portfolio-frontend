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

import DebtForm
    from "../components/forms/DebtForm";

import {
    debtsMock
} from "../mock/debtMock";

export default function DebtPage() {

    const [
        debts,
        setDebts
    ] = useState(
        debtsMock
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
            field: "debtName",
            headerName: "Debt Name"
        },

        {
            field: "debtType",
            headerName: "Debt Type"
        },

        {
            field: "outstandingAmount",
            headerName: "Outstanding Amount"
        },

        {
            field: "interestRate",
            headerName: "Interest Rate"
        },

        {
            field: "debtStartDate",
            headerName: "Start Date"
        }
    ];

    function handleCreate(
        data
    ) {

        const newDebt = {

            id: Date.now(),

            ...data
        };

        setDebts(
            previous => [

                ...previous,

                newDebt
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
                    Debts
                </Typography>

                <Button
                    variant="contained"
                    onClick={() =>
                        setOpen(true)
                    }
                >
                    Add Debt
                </Button>

            </Box>

            <DataTable
                columns={columns}
                rows={debts}
            />

            <FormDialog
                open={open}
                title="Add Debt"
                onClose={() =>
                    setOpen(false)
                }
                onSave={
                    handleSubmit(
                        handleCreate
                    )
                }
            >

                <DebtForm
                    register={register}
                />

            </FormDialog>

        </AppLayout>
    );
}