import useAuth from "@/hooks/useAuth";
import AppLoader from "./AppLoader";
import Router from "@/router/Router";
import { userAPI } from "@/services/auth";
import { useEffect, useState } from "react";

export default function AppContent() {
    const { isPending, data, status, fetchStatus } = useAuth() 

    return isPending ? <AppLoader /> : <Router />

}