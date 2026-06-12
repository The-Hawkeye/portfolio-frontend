import {
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Toolbar
} from "@mui/material";

import {
    useNavigate
} from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar() {

    const navigate =
        useNavigate();

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,

                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    backgroundColor:
                        "#1e293b",
                    color: "white"
                }
            }}
        >

            <Toolbar>

                Portfolio App

            </Toolbar>

            <List>

                <ListItemButton
                    onClick={() =>
                        navigate("/")
                    }
                >
                    <ListItemText
                        primary="Dashboard"
                    />
                </ListItemButton>

                <ListItemButton
                    onClick={() =>
                        navigate("/assets")
                    }
                >
                    <ListItemText
                        primary="Assets"
                    />
                </ListItemButton>

                <ListItemButton
                    onClick={() =>
                        navigate("/investments")
                    }
                >
                    <ListItemText
                        primary="Investments"
                    />
                </ListItemButton>

                <ListItemButton
                    onClick={() =>
                        navigate("/debts")
                    }
                >
                    <ListItemText
                        primary="Debts"
                    />
                </ListItemButton>

                <ListItemButton
                    onClick={() =>
                        navigate("/insurance")
                    }
                >
                    <ListItemText
                        primary="Insurance"
                    />
                </ListItemButton>

                <ListItemButton
                    onClick={() =>
                        navigate("/trends")
                    }
                >
                    <ListItemText
                        primary="Trends"
                    />
                </ListItemButton>

            </List>

        </Drawer>
    );
}