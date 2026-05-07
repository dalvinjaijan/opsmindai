import { createContext, useEffect, useState } from "react";


export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const url = import.meta.env.VITE_BACKEND_API;
    const [token, setToken] = useState("")
<<<<<<< HEAD
    const [username, setUsername] = useState("")
    const [roles, setRoles] = useState("")
=======
  const [username, setUsername] = useState("")
    const [role, setRole] = useState("user")
  
>>>>>>> 050e533222632fcf1447deef5a8a3b1551f11e29

    useEffect(()=>{
      if(localStorage.getItem("token")){
        setToken(localStorage.getItem("token"));
        setUsername(localStorage.getItem("name"))
        setRole(localStorage.getItem("role"))

      }
    },[])

  const contextValue = {
    url,
    token,
    setToken,
    username,
    setUsername,
<<<<<<< HEAD
    setRoles,
    roles
=======
    role,
    setRole
>>>>>>> 050e533222632fcf1447deef5a8a3b1551f11e29
  };
  console.log(roles);
  

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
}

export default StoreContextProvider;