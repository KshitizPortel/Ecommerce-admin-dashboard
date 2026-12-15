import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { resetStatus, setUserlogout } from "../store/authslice"

const Topheader = () => {
  const dispatch=useAppDispatch()
  const navigate=useNavigate()
  const selector=useAppSelector((state)=>state.auth)
  console.log(selector.user)
  const handleclick=()=>
  {
    localStorage.clear()
    dispatch(setUserlogout())
    dispatch(resetStatus())
    navigate("/signinform")
    console.log("Navigation called")
    console.log(selector.user)
  }
  return (
    <>
    <div>
      <div className="bg-orange-50 h-20 p-2 flex items-center justify-between">
        <div className="border border-gray-200 rounded ml-15 ">
          <label htmlFor="search"><i className="fa-solid fa-magnifying-glass p-2 text-xl cursor-pointer "></i></label>
            <input type="text" placeholder="Type to search"
            id="search"
            className="outline-none p-2 font-semibold rounded">
            </input>
        </div>
          <div className="">
            <button
            onClick={handleclick}
            className="bg-orange-600 px-4 py-2 rounded text-white font-semibold cursor-pointer"
            type="button">Log out</button>
          </div>
      </div>
    </div>
    </>
  )
}

export default Topheader
