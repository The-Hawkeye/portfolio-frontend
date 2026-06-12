import {
    AppBar,
    Toolbar,
    Typography
} from "@mui/material";

export default function Navbar() {

    return (

        <AppBar
            position="static"
            color="inherit"
            elevation={1}
        >

            <Toolbar>

                <Typography
                    variant="h6"
                >
                    Portfolio Management
                </Typography>

            </Toolbar>

        </AppBar>
    );
}