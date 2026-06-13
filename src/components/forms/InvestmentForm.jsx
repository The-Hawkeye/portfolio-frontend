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
            sx={{
                mt: 2
            }}
        >

            <TextField
                label="Investment Name"
                fullWidth
                {...register(
                    "investmentName"
                )}
            />

            <TextField
                label="Investment Type"
                fullWidth
                {...register(
                    "investmentType"
                )}
            />

            <TextField
                label="Current Value"
                type="number"
                fullWidth
                {...register(
                    "currentValue"
                )}
            />

            <TextField
                label="Investment Date"
                type="date"
                fullWidth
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