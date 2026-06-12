import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField
} from "@mui/material";

import {
    useForm
} from "react-hook-form";

export default function AssetForm({

    open,

    onClose,

    onSubmit

}) {

    const {

        register,

        handleSubmit,

        reset

    } = useForm();

    const submitHandler =
        data => {

            onSubmit(data);

            reset();
        };

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
        >

            <DialogTitle>
                Add Asset
            </DialogTitle>

            <DialogContent>

                <form
                    id="asset-form"
                    onSubmit={
                        handleSubmit(
                            submitHandler
                        )
                    }
                >

                    <Stack
                        spacing={2}
                        sx={{ mt: 1 }}
                    >

                        <TextField
                            label="Asset Name"
                            {...register(
                                "assetName"
                            )}
                        />

                        <TextField
                            label="Asset Type"
                            {...register(
                                "assetType"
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
                            label="Acquisition Date"
                            type="date"
                            InputLabelProps={{
                                shrink: true
                            }}
                            {...register(
                                "acquisitionDate"
                            )}
                        />

                    </Stack>

                </form>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    form="asset-form"
                    type="submit"
                >
                    Save
                </Button>

            </DialogActions>

        </Dialog>
    );
}