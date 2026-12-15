import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { login } from "../store/authslice"
import { Status } from "../types/status"
import { useNavigate } from "react-router-dom"
import Productform from "../components/Forms/Productform"

interface UserDataType
{
    email:string,
    password:string
}
interface password
{
    password:string
}

const Signinform = () => {
    const navigate=useNavigate()
    const dispatch=useAppDispatch()
    const {status}=useAppSelector((state)=>state.auth)
    const [showpassword, setShowpassword] = useState(false)
    const [userdata, setUserdata] = useState<UserDataType>({
        email:"",
        password:""
    })
    const handlechange=(e:ChangeEvent<HTMLInputElement>)=>
    {
        const {name,value}=e.target
        setUserdata(
            {
                ...userdata,
                [name]:value
            }
        )
    }

    const handlesubmit=(e:FormEvent<HTMLFormElement>)=>
    {
        e.preventDefault()
        dispatch(login(userdata))
    }

    const handlepassword=()=>
    {
        setShowpassword(!showpassword)
    }

    useEffect(()=>
    {
        if(status==Status.Sucess)
        {
            navigate("/dashboard",{replace:true})
        }
    },[status,navigate])
  return (
    <>
    <div className="flex items-center justify-center min-h-screen bg-orange-50">
      <form onSubmit={handlesubmit}>
        <div className="bg-white p-5 w-120 rounded flex flex-col gap-1">
            <h1 className="font-bold text-2xl">Sign In form</h1>
            <div className="mt-4 flex flex-col gap-1 ">
                <label 
                className="font-semibold"
                htmlFor="email">Email</label>
                <input 
                onChange={handlechange}
                name="email"
                value={userdata.email}
                autoComplete={userdata.email}
                className="border outline-none border-gray-200 rounded p-2 w-full "
                type="email" id="email" placeholder="Enter your email address"/>
            </div>
            <div className="mt-4 flex flex-col gap-1 ">
                <label 
                className="font-semibold"
                htmlFor="password">Password</label>
                <input
                onChange={handlechange}
                name="password" 
                value={userdata.password}
                autoComplete={userdata.password}
                className="border outline-none border-gray-200 rounded p-2 w-full "
                type={showpassword?"text":"password"} id="password" placeholder="Enter your password"/>
                <p 
                onClick={handlepassword}
                className="font-semibold cursor-pointer">{showpassword?"Hide":"Show"}</p>
            </div>
            <div className="flex justify-between mt-4 mb-4">
                <div className="flex gap-4">
                    <input type="checkbox" id="remember"/>
                    <label htmlFor="remember">Remember Me</label>
                </div>
                <p
                className="text-blue-400 cursor-pointer"
                >Forgot Password</p>
            </div>
            <div>
                <button
                className="w-full bg-blue-600 text-white font-bold cursor-pointer rounded p-2"
                type="submit">Sign In</button>
            </div>
        </div>
      </form>
    </div>
    </>
  )
}

export default Signinform
