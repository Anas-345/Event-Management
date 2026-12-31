import { Route, Routes } from "react-router";
import ProtectedLayout from "@/components/ui/layouts/ProtectedLayout";
import PublicLayout from "@/components/ui/layouts/PublicLayout";
import Auth from "@/pages/auth/Auth";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Dashboard from "@/pages/Dashboard";
import Home from "@/pages/Home";
import AddEvent from "@/pages/events/AddEvent";
import AllEvents from "@/pages/events/AllEvents";
import EventDetail from "@/pages/events/EventDetail";
import RouteLayer from "@/components/ui/layouts/RouteLayer";

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<PublicLayout />}>
                <Route index element={<Home />} />
                <Route path="auth" element={<Auth />}>
                    <Route path="register" element={<Register />} />
                    <Route path="login" element={<Login />} />
                </Route>
            </Route>
            <Route path="/dashboard" element={<ProtectedLayout />}>
                <Route index element={<Dashboard />} />
                <Route element={<RouteLayer />}>
                    <Route path="add-event" element={<AddEvent />} />
                    <Route path="edit-event/:eventId" element={<AddEvent />} />
                </Route>
                <Route path="all-events" element={<AllEvents />} />
                <Route path="event-details/:eventId" element={<EventDetail />} />
            </Route>
        </Routes>
    )
}