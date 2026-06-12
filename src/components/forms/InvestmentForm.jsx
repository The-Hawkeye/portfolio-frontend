import {
    Stack,
    TextField
} from "@mui/material";

export default function InvestmentForm({

    register

}) {

    return (

        <Stack
            spacing={2}
            sx={{ mt: 1 }}
        >

            <TextField
                label="Investment Name"
                {...register(
                    "investmentName"
                )}
            />

            <TextField
                label="Investment Type"
                {...register(
                    "investmentType"
                )}
            />

            <TextField
                label="Current Value"
                type="number"
                {...register(
                    "currentValue"
                )}
            />

            <TextField
                label="Investment Date"
                type="date"
                InputLabelProps={{
                    shrink: true
                }}
                {...register(
                    "investmentDate"
                )}
            />

        </Stack>

    );
}