import {
    Stack,
    TextField
} from "@mui/material";

export default function DebtForm({
    register
}) {

    return (

        <Stack
            spacing={2}
            sx={{
                mt: 2
            }}
        >

            <TextField
                label="Debt Name"
                fullWidth
                {...register(
                    "debtName"
                )}
            />

            <TextField
                label="Debt Type"
                fullWidth
                {...register(
                    "debtType"
                )}
            />

            <TextField
                label="Outstanding Amount"
                type="number"
                fullWidth
                {...register(
                    "outstandingAmount"
                )}
            />

            <TextField
                label="Interest Rate"
                type="number"
                fullWidth
                {...register(
                    "interestRate"
                )}
            />

            <TextField
                label="Debt Start Date"
                type="date"
                fullWidth
                InputLabelProps={{
                    shrink: true
                }}
                {...register(
                    "debtStartDate"
                )}
            />

        </Stack>
    );
}