import useAuth from "@/hooks/useAuth";
import { Navigate, Outlet } from "react-router";

export default function RouteLayer({ allowedRole = ['organizer'] }) {
    const { data } = useAuth()
    const currentRole = data?.data?.role
    return allowedRole.includes(currentRole) ? <Outlet /> : <Navigate to="/dashboard" replace />
}