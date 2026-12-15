import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "../../store/hooks"


const Protectedroute = () => {
    const token=useAppSelector((state)=>state.auth.user.token)
    if(!token)
    {
        return <Navigate to="/signinform" replace/>
    }
    return <Outlet/>
  return (
    <div>
      
    </div>
  )
}

export default Protectedroute
