

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { deleteorder } from "../../store/dataslice";
import { Link } from "react-router-dom";

const Ordertable=()=>
{
  const selector=useAppSelector((state)=>state.datas.orders)
  const dispatch=useAppDispatch()
  const handledelete=(id:string)=>
  {
    dispatch(deleteorder(id))
  }
return(
  <div className="p-4">
    <div className="">
      <h1 className="font-semibold text-2xl text-gray-800">Order table</h1>
      <p className="mt-1 font-semibold text-sm text-gray-700">Manage and monitor orders</p>
    </div>
    <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden w-full">
      <table className="text-center w-full table-fixed">
        <thead className="bg-gray-100 text-gray-800 font-bold">
          <tr>
            <th className="px-6 py-4 font-bold">Id</th>
            <th className="px-6 py-4 font-bold">Created At</th>
            <th className="px-6 py-4 font-bold">Payment Status</th>
            <th className="px-6 py-4 font-bold">Order Status</th>
            <th className="px-6 py-4 font-bold">Total Amount</th>
            <th className="px-6 py-4 font-bold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-400">
            {
              selector.map((order)=>
              (
                  <tr
                  key={order.id}
                   className="hover:bg-gray-300 transition-colors">
                    
                    <td className="lg:px-4 lg:py-4 px-2 py-3 font-semibold text-gray-800 cursor-pointer hover:text-blue-400 hover:underline transition-colors active:text-red-400">
                      <Link to={`/singleorderpage/${order.id}`}>
                        {order.id}
                      </Link>
                    </td>
                    
                    <td className="lg:px-4 lg:py-4 px-2 py-3 font-semibold text-gray-800">{new Date(order.createdAt).toLocaleString("en-Us",
                      {timeZone:"Asia/Kathmandu"}
                    )}</td>
                    <td className="lg:px-4 lg:py-4 px-2 py-3 font-semibold text-gray-800">{order.Payment.paymentstatus}</td>
                    <td className="lg:px-4 lg:py-4 px-2 py-3 font-semibold text-gray-800">{order.orderstatus}</td>
                    <td className="lg:px-4 lg:py-4 px-2 py-3 font-semibold text-gray-800">{order.totalamt}</td>
                    <td className="lg:px-4 lg:py-4 px-2 py-3 font-semibold text-gray-800">
                      <div className="flex justify-center items-center gap-4">
                        <i className="fa-solid fa-eye cursor-pointer"></i>
                        <i className="fa-solid fa-trash cursor-pointer"
                        onClick={()=>
                          {
                            handledelete(order.id)}
                          }
                        ></i>
                        <i className="fa-solid fa-pen-to-square cursor-pointer"></i>
                      </div>
                    </td>
                  </tr>
                )
              )
}
          
        </tbody>
      </table>
      <div className="">
        <p className="font-semibold text-2xl px-4">Showing {selector.length} orders</p>
      </div>
    </div>
  </div>
)
}

export default Ordertable;