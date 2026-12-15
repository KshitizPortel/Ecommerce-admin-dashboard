import axios from "axios";


const APIAuthenticate=axios.create({
    baseURL:"http://localhost:3000/",
    headers:{
        "Content-type":"Application/json",
        "Accept":"Application/json"
        // "Authorization":`${localStorage.getItem("token")}`
    }
})

APIAuthenticate.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `${token}`;
    }

    return config;
});

const API=axios.create({
    baseURL:"http://localhost:3000/",
    headers:{
        "Content-type":"Application/json",
        "Accept":"Application/json"
    }
})
export { APIAuthenticate,API}