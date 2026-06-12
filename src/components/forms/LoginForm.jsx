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
    loginSchema
} from "../../validation/loginSchema";

export default function LoginForm({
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
                loginSchema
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
                    label="Email"
                    fullWidth
                    error={
                        !!errors.email
                    }
                    helperText={
                        errors.email
                            ?.message
                    }
                    {...register(
                        "email"
                    )}
                />

                <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    error={
                        !!errors.password
                    }
                    helperText={
                        errors.password
                            ?.message
                    }
                    {...register(
                        "password"
                    )}
                />

                <Button
                    type="submit"
                    variant="contained"
                    disabled={
                        loading
                    }
                >
                    Login
                </Button>

            </Stack>

        </form>
    );
}