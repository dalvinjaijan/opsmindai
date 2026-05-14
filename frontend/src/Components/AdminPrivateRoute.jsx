import {FC, useContext, useEffect} from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';
import Home from './Home';



const AdminPrivateRoute = ({role}) => {
  const navigate=useNavigate()
    const contextValues = useContext(StoreContext);
    console.log("token",contextValues)
  useEffect(()=>{
    if(!contextValues.token){
      navigate('/')
    }else if(contextValues.role!==role){
      navigate('/')

    } 

  })

 
    return (contextValues.token && contextValues.role==="admin") ? (<div><Outlet/></div>):<Home />
}

export default AdminPrivateRoute
