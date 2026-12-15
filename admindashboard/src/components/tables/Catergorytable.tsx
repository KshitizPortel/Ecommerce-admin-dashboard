import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../store/hooks"
import {deletecatergory, getcatergory } from "../../store/dataslice"

const Catergorytable = () => {
    const selector=useAppSelector((state)=>state.datas.catergorydetails)
    const dispatch=useAppDispatch()
    const handledelete=(id:string)=>
    {
        dispatch(deletecatergory(id))
    }
    useEffect(()=>
    {
        dispatch(getcatergory())
    },[])
  return (
    <>
    <div className="p-4">
        <h1 className="font-semibold text-2xl text-gray-800">Catergory table</h1>
        <p className="mt-1 font-semibold text-sm text-gray-700">Monitor and manage catergory</p>
        <div className="bg-white border border-gray-200 shadow-sm rounded w-full">
            <table className="table-fixed w-full text-center">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="px-6 py-4 font-bold">Id</th>
                        <th className="px-6 py-4 font-bold">Catergory Name</th>
                        <th className="px-6 py-4 font-bold">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-blue-400">
                    {
                        selector.length>0 && selector.map((data)=>
                        {
                            return(
                            <tr key={data.id}
                            className="hover:bg-blue-100"
                            >
                                <td className="lg:px-4 lg:py-4 px-2 py-3 cursor-pointer">{data.id}</td>
                                <td className="lg:px-4 lg:py-4 px-2 py-3 cursor-pointer">{data.CatergoryName}</td>
                                <td className="lg:px-4 lg:py-4 px-2 py-3 cursor-pointer flex items-center justify-center gap-4">
                                    <i className="fa-solid fa-eye cursor-pointer"></i>
                                    <i 
                                    onClick={()=>
                                    {
                                        handledelete(data.id)
                                    }
                                    }
                                    className="fa-solid fa-trash cursor-pointer"></i>
                                    <i className="fa-solid fa-pen-to-square cursor-pointer"></i>
                                </td>
                            </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        <div className="">
            <p className="font-semibold text-2xl px-4">Showing {selector.length} categories</p>
      </div>
    </div>
    </div>
    </>
  )
}

export default Catergorytable
