import { useState, type ChangeEvent, type FormEvent } from "react"
import { useAppDispatch, useAppSelector } from "../../store/hooks"
import { addcatergory, type addCatergorytype } from "../../store/dataslice"
import { useNavigate } from "react-router-dom"


const Catergoryform = () => {    
    const dispatch=useAppDispatch()
    const selector=useAppSelector((state)=>state.datas.catergorydetails)
    const {status}=useAppSelector((state)=>state.datas)
    const navigate=useNavigate()
    console.log(selector)
    const [catergorydata, setCatergoryData] = useState<addCatergorytype>({
        catergoryname:""
    })
    const handlechange=(e:ChangeEvent<HTMLInputElement>)=>
    {
        const {name,value}=e.target
        setCatergoryData({
            ...catergorydata,
            [name]:value
        })
    }

    const handlesubmit=async (e:FormEvent<HTMLFormElement>)=>
    {
        e.preventDefault()
        try
        {
            await dispatch(addcatergory(catergorydata));  
            navigate("/dashboard")
        } 
        catch (error) {
            console.log(error)
        }
    }
  return (
    <>
    <form 
    className="ml-20 mt-10"
    onSubmit={handlesubmit}>
        <div className="bg-white rounded shadow-sm border border-gray-200 p-4 max-w-lg">
            <h1 className="font-bold text-2xl text-center text-gray-800">Add Catergory form</h1>
            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="catergoryname">Catergory Name</label>
                <input type="text" 
                onChange={handlechange}
                name="catergoryname"
                className="outline-none border border-gray-200 p-1 rounded"  
                value={catergorydata.catergoryname} placeholder="Enter catergory name"></input>
            </div>

            <div className="flex items-center justify-center px-4">
                <button
                className="border-none outline-none bg-blue-600 cursor-pointer w-full rounded text-2xl text-white font-semibold"
                type="submit">Add Catergory</button>
            </div>
        </div>
    </form>
    </>
  )
}

export default Catergoryform
