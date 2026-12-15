// import watch from '../../../assets/watch.jpg'
// import { useParams } from "react-router-dom"
// import { useEffect } from "react"

import { useEffect, useState, type ChangeEvent } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { useParams } from "react-router-dom"
import { changeorderstatus, getorderdetails } from "../store/dataslice"
import { io } from "socket.io-client"
import { socket } from "../App"

// import { useAppDispatch, useAppSelector } from "../store/hooks"
const SingleOrderpage = () => {
    const {id}=useParams()
    const [change, setChange] = useState({
        orderid:id,
        orderstatus:""
    })
    const orderdetails=useAppSelector((state)=>state.datas.orderdetails)
    const dispatch=useAppDispatch()
    const handlechange= async (e:ChangeEvent<HTMLSelectElement>)=>
    { 
        const {name,value}=e.target
        const updatedchange={
            ...change,
            [name]:value
        }
        setChange(updatedchange)
        if(id){
            socket.emit("updateorderstatus",{
                status:e.target.value,
                userid:orderdetails[0].Order.userId,
                orderid:id
            })
        }
        dispatch(changeorderstatus(updatedchange))
    }

    const handlepaymentchange=(e:ChangeEvent<HTMLSelectElement>)=>
    {
        if(id)
        {
            socket.emit("updatepaymentstatus",{
             orderid:id,
             paymentstatus:e.target.value,
             userid:orderdetails[0].Order.userId   
            }
            )
        }
    }
    useEffect(()=>
    {
        if(id)
        {
            dispatch(getorderdetails(id))
        }
    },[dispatch])
  return (
    <>
    <div className="w-full bg-orange-50 p-10">
        <div className="w-full flex gap-5">
            <div className="w-2/3 bg-white p-4 m-4">
            <h1 
            className="font-bold text-3xl text-orange-700 text-center mb-3"
            >My Orders</h1>
            {
                orderdetails.length>0 && orderdetails.map((orderdata)=>
                {
                    return(
                        <div  key= {orderdata?.Order.id} className="flex justify-between items-center bg-gray-100 m-2 rounded">
                            <div
                                className="flex items-center gap-5"
                                >
                                    {/* <img
                                    className="w-40 object-cover p-1"
                                    src={watch}></img> */}
                                    <h1
                                    className="font-bold text-3xl"
                                    >{orderdata?.Product?.Productname}</h1>
                            </div>

                            <div className="flex gap-10 font-semibold text-2xl px-5">
                                <p>Price:${orderdata?.Product?.Price}</p>
                                <p>Qty:{orderdata?.Quantity}</p>
                                <p>Total:${orderdata?.Quantity * orderdata?.Product?.Price}</p>
                            </div>
                    </div>
                    )
                })
            }
            
            </div>
            <div className="w-1/3 bg-white p-4 m-4 gap flex flex-col items-center gap-4">
            <h1 className="font-bold text-3xl">Customer Details</h1>
            <div className=" flex flex-col gap-5 font-semibold">
                <p >Address:  {orderdetails[0]?.Order.shippingaddr}</p>
                <p>Phone number:  {orderdetails[0]?.Order?.phonenumber}</p>
                <div className="flex gap-5 mt-4">
                    <button 
                    className="bg-blue-500 text-white px-2 py-1 rounded cursor-pointer font-semibold"
                    type="button">Select Order Status</button>
                    <select
                    name="orderstatus"
                    onChange={handlechange}
                    className="p-2 border border-gray-300 rounded-lg 
                            bg-white text-gray-700 font-medium text-sm
                            outline-none cursor-pointer"
                    >
                        <option value="pending">Pending</option>
                        <option value="cancel">Cancel</option>
                        <option value="delivered">Delivered</option>
                        <option value="processing">Processing</option>
                        <option value="ontheway">On the way</option>
                    </select>  
                </div>

                <div className="flex gap-5 mt-4">
                    <button 
                    className="bg-red-400 text-white px-2 py-1 rounded cursor-pointer font-semibold"
                    type="button">Select Payment Status</button>
                    <select
                    onChange={handlepaymentchange}
                    className="p-2 border border-gray-300 rounded-lg 
                            bg-white text-gray-700 font-medium text-sm
                            outline-none cursor-pointer">
                        <option value="paid">Paid</option>
                        <option value="unpaid">Unpaid</option>
                    </select>  
                </div>

                <button
                className="bg-red-500 mt-5 text-white font-semibold crusor-pointer  w-full p-2 rounded"
                 type="button">Delete Order</button>
            </div>

            </div>
        </div>

        
            <div className="flex gap-10 m-4 text-gray-800 ">
                <div className="bg-white w-100 rounded p-4">
                    <h1 className="font-bold text-2xl text-center text-orange-600">Summary</h1>
                    <div className="flex justify-between items-center font-semibold p-2">
                        <div className="text-gray-500">
                            <p>Payment Method</p>
                            <p>Payment Status</p>
                            <p>Order Status</p>
                        </div>
                        <div>
                            <p>{orderdetails[0]?.Order?.Payment?.paymentmethod}</p>
                            <p>{orderdetails[0]?.Order?.Payment?.paymentstatus}</p>
                            <p>{orderdetails[0]?.Order?.orderstatus}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white w-100 rounded p-4 ">
                    <h1 className="font-bold text-2xl text-center text-orange-600">Shipping</h1>
                    <div className="flex items-center justify-between p-2">
                        <div>
                            <p className="font-semibold">Delivery charge</p>
                            <p className="text-sm">Delivery with in 24 hours</p>
                        </div>
                        <div>
                            <p>$10</p>
                        </div>
                    </div>
                </div>
            </div>
        <div>

        </div>
    </div>
    </>
  )
}
export default SingleOrderpage