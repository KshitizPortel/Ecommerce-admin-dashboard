import  { useState, type ChangeEvent } from 'react'

import { Link, useNavigate } from "react-router-dom"

const Sidebar = () => {
  const [selected, setSelected] = useState("")
  const navigate=useNavigate()
  const handlechange=(e:ChangeEvent<HTMLSelectElement>)=>
  {
    const path=e.target.value 
    if(path)
    {
      setSelected("")
      navigate(path)
    }
  }
  return (
    <div>
      <div className="bg-orange-50 w-75 h-full  flex flex-col items-center p-5 font-semibold text-2xl">
      <h1 className="font-bold text-3xl">Admin Dashboard</h1>
      <div className="mt-10">
        <h1 className="font-bold text-3xl mb-5">Menus</h1>
        <div className="flex flex-col gap-10">
          <Link to="/dashboard">
          <p className="cursor-pointer">
            <select className="w-50">
              <option value="dashboard">Dashboard</option>
              <option value="Ecommerce">Ecommerce</option>
            </select>
          </p>
          </Link>
          <p>
            <select 
            value={selected}
            onChange={handlechange}
            className="w-full cursor-pointer bg-transparent focus:outline-none">
              <option value="">Forms</option>
              <option value="/productform">Product Form</option>
              <option value="/catergoryform">Catergory Form</option>
            </select>
          </p>
          <p>Data</p>
          <Link to="/settings">
          <p className="cursor-pointer">Settings</p>
          </Link>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Sidebar
