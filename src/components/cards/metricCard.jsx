import {
    Card,
    CardContent,
    Typography
} from "@mui/material";

export default function MetricCard({
    title,
    value
}) {

    return (

        <Card
            elevation={2}
        >

            <CardContent>

                <Typography
                    color="text.secondary"
                >
                    {title}
                </Typography>

                <Typography
                    variant="h5"
                    sx={{
                        mt: 1,
                        fontWeight: 600
                    }}
                >
                    ₹ {Number(
                        value || 0
                    ).toLocaleString()}
                </Typography>

            </CardContent>

        </Card>
    );
}