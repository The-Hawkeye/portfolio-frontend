import {
    Button,
    Stack,
    TextField
} from "@mui/material";

import {
    useForm
} from "react-hook-form";

import {
    zodResolver
} from "@hookform/resolvers/zod";

import {
    registerSchema
} from "../../validation/registerSchema";

export default function RegisterForm({
    onSubmit,
    loading
}) {

    const {

        register,

        handleSubmit,

        formState: {
            errors
        }

    } = useForm({

        resolver:
            zodResolver(
                registerSchema
            )
    });

    return (

        <form
            onSubmit={
                handleSubmit(
                    onSubmit
                )
            }
        >

            <Stack
                spacing={2}
            >

                <TextField
                    label="First Name"
                    {...register(
                        "firstName"
                    )}
                />

                <TextField
                    label="Last Name"
                    {...register(
                        "lastName"
                    )}
                />

                <TextField
                    label="Email"
                    {...register(
                        "email"
                    )}
                />

                <TextField
                    type="password"
                    label="Password"
                    {...register(
                        "password"
                    )}
                />

                <Button
                    variant="contained"
                    type="submit"
                    disabled={
                        loading
                    }
                >
                    Register
                </Button>

            </Stack>

        </form>
    );
}