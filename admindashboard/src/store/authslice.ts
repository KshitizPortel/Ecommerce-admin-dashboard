import {createSlice} from '@reduxjs/toolkit'
import type{PayloadAction} from '@reduxjs/toolkit'
import {API} from '../http/http'
import {Status} from '../types/status'
import type { AppDispatch } from './store'
// import axios from 'axios'

interface Login
{
    email:string,
    password:string
}
interface User
{
    username:string| null,
    email:string| null,
    password:string| null,
    token:string| null
}
interface authuser
{
    user:User,
    status:Status
}
const initialState:authuser={
    user:{
        username:null,
        email:null,
        password:null,
        token:localStorage.getItem("token") 
    },
    status:Status.Loading
}
const authslice=createSlice({
    name:'auth',
    initialState:initialState,
    reducers:{
        setUser(state:authuser,action:PayloadAction<User>){
            state.user=action.payload 
        },
        setStatus(state:authuser,action:PayloadAction<Status>){
            state.status=action.payload
        },
        resetStatus(state:authuser)
        {
            state.status=Status.Loading
        },
        setToken(state:authuser,action:PayloadAction<string>)
        {
            state.user.token=action.payload
        },
        resetToken(state:authuser)
        {
            state.user.token=""
        },
        setUserlogout(state:authuser)
        {
            state.user={
                username:null,
                email:null,
                password:null,
                token:null

            }
        }
    }
})
export const {setUser,setStatus,resetStatus,setToken,resetToken,setUserlogout}=authslice.actions
export default authslice.reducer

export function login(data:Login)
{
    return async function loginThunk(dispatch:AppDispatch)
    {
        dispatch(setStatus(Status.Loading))
        try {
            const response=await API.post("admin/login",data)
            const {jwtdata}=response.data
            if(response.status==200)
            {
          
                dispatch(setToken(jwtdata)) 
                dispatch(setStatus(Status.Sucess))
                localStorage.setItem("token",jwtdata)
            }
            else{
                dispatch(setStatus(Status.Error))
            }

        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}