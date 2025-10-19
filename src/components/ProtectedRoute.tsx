import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks/useAppDispatch";
import Loader from "./Loader";

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
    const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth);

    if (loading) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requireAdmin && user?.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}
