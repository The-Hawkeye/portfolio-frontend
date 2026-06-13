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

import InsuranceForm
    from "../components/forms/InsuranceForm";

import {
    insuranceMock
} from "../mock/insuranceMock";

export default function InsurancePage() {

    const [
        insurances,
        setInsurances
    ] = useState(
        insuranceMock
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
            field: "policyName",
            headerName: "Policy Name"
        },

        {
            field: "policyType",
            headerName: "Policy Type"
        },

        {
            field: "sumAssured",
            headerName: "Coverage"
        },

        {
            field: "premiumAmount",
            headerName: "Premium"
        },

        {
            field: "policyStartDate",
            headerName: "Start Date"
        }
    ];

    function handleCreate(
        data
    ) {

        const newPolicy = {

            id: Date.now(),

            ...data
        };

        setInsurances(
            previous => [

                ...previous,

                newPolicy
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
                    Insurance
                </Typography>

                <Button
                    variant="contained"
                    onClick={() =>
                        setOpen(true)
                    }
                >
                    Add Policy
                </Button>

            </Box>

            <DataTable
                columns={columns}
                rows={insurances}
            />

            <FormDialog
                open={open}
                title="Add Policy"
                onClose={() =>
                    setOpen(false)
                }
                onSave={
                    handleSubmit(
                        handleCreate
                    )
                }
            >

                <InsuranceForm
                    register={register}
                />

            </FormDialog>

        </AppLayout>
    );
}