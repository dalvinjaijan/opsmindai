import React from 'react'
import Adminpage from '../Components/Adminpage'
import Documents from '../Components/Documents.jsx'
import AdminPrivateRoute from '../Components/AdminPrivateRoute.jsx'
import { Route, Routes } from 'react-router-dom'

const AdminRoute = () => {
  return (
   <Routes>
          <Route element={<AdminPrivateRoute role={'admin'} />}>
               <Route path="/adminpage" element={<Adminpage />} />
                      <Route path="/documents" element={<Documents />} />
                  </Route>
    </Routes>
  )
}

export default AdminRoute
