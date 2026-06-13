import {
    Navigate
} from "react-router-dom";

import {
    useAuth
} from "../../auth/useAuth";

import Loader
from "../common/Loader";

export default function ProtectedRoute({
    children
}) {

    const {
        authenticated,
        initialized
    } = useAuth();

    if (!initialized) {

        return <Loader />;
    }

    if (!authenticated) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    return children;
}