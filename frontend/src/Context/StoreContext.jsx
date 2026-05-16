import { createContext, useEffect, useState } from "react";


export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const url = import.meta.env.VITE_BACKEND_API;
    const [token, setToken] = useState("")

    const [username, setUsername] = useState("")
    const [role, setRole] = useState("user")
    const [chats, setChats] = useState([]);
    const [usermail, SetUserEmail] = useState("");
  

    useEffect(()=>{
      if(localStorage.getItem("token")){
        setToken(localStorage.getItem("token"));
        setUsername(localStorage.getItem("name"))
        setRole(localStorage.getItem("role"))
        SetUserEmail(localStorage.getItem("email"));
      }
    },[])

  const contextValue = {
    url,
    token,
    setToken,
    username,
    setUsername,
    role,
    setRole,
    SetUserEmail,
    usermail
  };
  

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
}

export default StoreContextProvider;