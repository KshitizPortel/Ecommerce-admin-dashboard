// import React from 'react'

import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../store/hooks"
import Singlecard from "./Singlecard"
import { fetchorderitem, fetchproduct, fetchuser, getcatergory } from "../../store/dataslice"

const Card = () => {

  const dispatch=useAppDispatch()
  const {users,products,orders,catergorydetails}=useAppSelector((state)=>state.datas)
  const countLength={
    countUser:users.length,
    countProduct:products.length,
    countOrders:orders.length,
    countCatergories:catergorydetails.length
  }
  useEffect(()=>
  {
    dispatch(fetchproduct())
    dispatch(fetchorderitem())
    dispatch(fetchuser())
    dispatch(getcatergory())
  },[])
  return (
    <div className="flex gap-4 flex-wrap">
        <Singlecard title="User" length={countLength.countUser}/>
        <Singlecard title="Product" length={countLength.countProduct}/>
        <Singlecard title="Order" length={countLength.countOrders}/>
        <Singlecard title="Catergories" length={countLength.countCatergories}/>
    </div>
  )
}

export default Card
