import {
    Box,
    Typography
} from "@mui/material";

import {
    TypeAnimation
} from "react-type-animation";

export default function HeroSection() {

    return (

        <Box
            sx={{
                flex: 1,

                background:
                    "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)",

                color: "white",

                display: "flex",

                flexDirection: "column",

                justifyContent: "center",

                alignItems: "center",

                padding: 8
            }}
        >

            <Typography
                variant="h2"
                fontWeight={700}
                gutterBottom
            >
                Portfolio Management
            </Typography>

            <TypeAnimation
                sequence={[
                    "Manage Your Portfolio",
                    2000,

                    "Track Assets & Investments",
                    2000,

                    "Monitor Insurance Coverage",
                    2000,

                    "Analyze Net Worth Trends",
                    2000,

                    "Plan Your Financial Future",
                    2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{
                    fontSize: "2rem",
                    textAlign: "center",
                    display: "inline-block",
                    minHeight: "60px"
                }}
            />

            <Typography
                sx={{
                    mt: 4,
                    textAlign: "center",
                    maxWidth: 500,
                    opacity: 0.9
                }}
            >
                Track your assets, investments,
                debts and insurance policies in
                one place and visualize your
                net worth growth over time.
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    gap: 8,
                    mt: 8
                }}
            >

                <Box
                    sx={{
                        textAlign: "center"
                    }}
                >
                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        4
                    </Typography>

                    <Typography>
                        Modules
                    </Typography>
                </Box>

                <Box
                    sx={{
                        textAlign: "center"
                    }}
                >
                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        5
                    </Typography>

                    <Typography>
                        Trend Charts
                    </Typography>
                </Box>

            </Box>

        </Box>
    );
}