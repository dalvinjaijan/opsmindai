import axios from 'axios'

const api = axios.create({ 
    baseURL: import.meta.env.VITE_BACKEND_API,
    withCredentials:true
})


const adminApi=axios.create({ 
    baseURL: import.meta.env.VITE_BACKEND_ADMINAPI,
    withCredentials:true
})

api.interceptors.response.use(
  res => res,
  async (err) => {
    const originalRequest = err.config;

    //  prevent loop
    if (originalRequest.url.includes("/auth/refresh-token")) {
      return Promise.reject(err);
    }

    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await api.post("/auth/refresh-token");
        return api(originalRequest);
      } catch (refreshError) {
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(err);
  }
);

export {
    api,
    adminApi
}