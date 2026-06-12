import {

    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button

} from "@mui/material";

export default function FormDialog({

    open,

    title,

    children,

    onClose,

    onSave

}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
        >

            <DialogTitle>

                {title}

            </DialogTitle>

            <DialogContent>

                {children}

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={onSave}
                >
                    Save
                </Button>

            </DialogActions>

        </Dialog>
    );
}