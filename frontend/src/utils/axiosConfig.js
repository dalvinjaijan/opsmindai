import axios from 'axios'

const api = axios.create({ 
    baseURL: import.meta.env.VITE_BACKEND_API,
    withCredentials:true
})


const adminApi=axios.create({ 
    baseURL: import.meta.env.VITE_BACKEND_ADMINAPI,
    withCredentials:true
})

export {
    api,
    adminApi
}