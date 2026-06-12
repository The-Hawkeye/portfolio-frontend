import {
    Box,
    Button,
    Typography
} from "@mui/material";

import {
    useEffect,
    useState
} from "react";

import AppLayout
from "../components/layout/AppLayout";

import AssetTable
from "../components/tables/AssetTable";

import AssetForm
from "../components/forms/AssetForm";

import {
    getAssets,
    createAsset
} from "../api/assetApi";

import {
    toast
} from "react-toastify";

export default function AssetPage() {

    const [
        assets,
        setAssets
    ] = useState([]);

    const [
        open,
        setOpen
    ] = useState(false);

    useEffect(() => {

        loadAssets();

    }, []);

    async function loadAssets() {

        try {

            const response =
                await getAssets();

            setAssets(
                response.data
            );

        } catch {

            toast.error(
                "Failed to load assets"
            );
        }
    }

    async function handleCreate(
        request
    ) {

        try {

            await createAsset(
                request
            );

            toast.success(
                "Asset created successfully"
            );

            setOpen(false);

            loadAssets();

        } catch {

            toast.error(
                "Failed to create asset"
            );
        }
    }

    return (

        <AppLayout>

            <Box
                sx={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    mb: 3
                }}
            >

                <Typography
                    variant="h4"
                >
                    Assets
                </Typography>

                <Button
                    variant="contained"
                    onClick={() =>
                        setOpen(true)
                    }
                >
                    Add Asset
                </Button>

            </Box>

            <AssetTable
                assets={assets}
            />

            <AssetForm
                open={open}
                onClose={() =>
                    setOpen(false)
                }
                onSubmit={
                    handleCreate
                }
            />

        </AppLayout>
    );
}