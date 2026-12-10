import { Navigate } from "react-router-dom";
import keycloak from "../keycloak";

interface ProtectedRouteProps {
    children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
    if (!keycloak.authenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;