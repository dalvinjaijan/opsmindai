import { api } from "../utils/axiosConfig"

async function logoutApi() {
    try {
         const response = await api.post('/api/auth/logout')
    return response.data
    } catch (error) {
        throw error.message
    }
   
}

export  {
    logoutApi
}