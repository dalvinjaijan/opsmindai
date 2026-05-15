import React, { useContext } from 'react'
import { StoreContext } from '../Context/StoreContext'
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const {token, role} = useContext(StoreContext);
    return (
        token ? <Outlet /> : <Navigate to="/login" />
    )
}

export default ProtectedRoute