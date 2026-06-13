import {
    Stack,
    TextField
} from "@mui/material";

export default function InsuranceForm({
    register
}) {

    return (

        <Stack
            spacing={2}
            sx={{ mt: 1 }}
        >

            <TextField
                label="Policy Name"
                {...register(
                    "policyName"
                )}
            />

            <TextField
                label="Policy Type"
                {...register(
                    "policyType"
                )}
            />

            <TextField
                label="Sum Assured"
                type="number"
                {...register(
                    "sumAssured"
                )}
            />

            <TextField
                label="Premium Amount"
                type="number"
                {...register(
                    "premiumAmount"
                )}
            />

            <TextField
                label="Policy Start Date"
                type="date"
                InputLabelProps={{
                    shrink: true
                }}
                {...register(
                    "policyStartDate"
                )}
            />

        </Stack>

    );
}