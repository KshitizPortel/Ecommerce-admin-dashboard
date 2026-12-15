import{ deleteuser } from "../../store/dataslice"
import { useAppDispatch, useAppSelector } from "../../store/hooks"


const Usertable = () => {
    const selector=useAppSelector((state)=>state.datas.users)
    const dispatch=useAppDispatch()
    const handleclick=(id:string)=>
    {
        dispatch(deleteuser(id))
        console.log(`deleted user id: {id}`)
    }
    
  return (
    <div className="p-4">
      <h1 className="font-semibold text-2xl text-gray-800">User table</h1>
      <p className="font-semibold text-1xl text-gray-800">Monitor and manage users</p>
      <div className="w-full bg-white border rounded border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-center table-fixed">
            <thead className="bg-gray-200 text-gray-800 cursor-pointer">
                <tr>
                    <th className="font-semibold px-6 py-4">Id</th>
                    <th className="font-semibold px-6 py-4">Username</th>
                    <th className="font-semibold px-6 py-4">Email</th>
                    <th className="font-semibold px-6 py-4">Actions</th>
                </tr>
            </thead> 

            <tbody className="divide-y divide-blue-500">
                {
                    selector.map((user)=>
                    <tr
                    key={user.id}
                     className="hover:bg-blue-100 cursor-pointer">
                        <td className="font-semibold lg:px-4 lg:py-4 px-2 py-3">{user.id}</td>
                        <td className="font-semibold lg:px-4 lg:py-4 px-2 py-3">{user.username}</td>
                        <td className="font-semibold lg:px-4 lg:py-4 px-2 py-3">{user.email}</td>
                        <td>
                            <div className="flex items-center justify-center gap-2">
                                <i className="fa-solid fa-eye cursor-pointer"></i>
                                <i 
                                onClick={()=>
                                {
                                    handleclick(user.id)
                                }
                                }
                                className="fa-solid fa-trash cursor-pointer"></i>
                                <i className="fa-solid fa-pen-to-square cursor-pointer"></i>
                            </div>
                        </td>
                    </tr>
                    )
                }
            </tbody>
        </table>
        <p className="font-semibold text-2xl px-4">Showing {selector.length} users</p>
      </div>
    </div>
  )
}

export default Usertable
