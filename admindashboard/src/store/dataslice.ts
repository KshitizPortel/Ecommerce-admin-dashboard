import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Catergorydata, InitialState, OrderData, OrderDetails, Product, User } from "../types/data";
import { Status } from "../types/status";
import { APIAuthenticate } from "../http/http";
 
 const initialState:InitialState={
    products:[],
    orders:[],
    users:[],
    status:Status.Loading,
    singleproduct:null,
    catergorydetails:[],
    orderdetails:[]
 }

export interface addproducttype
{
    productname:string,
    price:string,
    quantity:number,
    productdescription:string,
    Catergoryid:string,
    image: File | null
}

export interface addCatergorytype
{
    catergoryname:string
}

 const dataSlice=createSlice({
    name:'data',
    initialState:initialState,
    reducers:{
        setStatus(state:InitialState,action:PayloadAction<Status>)
        {
            state.status=action.payload 
        },
        setProduct(state:InitialState,action:PayloadAction<Product[]>)
        {
            state.products=action.payload 
        },
        setUser(state:InitialState,action:PayloadAction<User[]>)
        {
            state.users=action.payload 
        },
        setOrder(state:InitialState,action:PayloadAction<OrderData[]>)
        {
            state.orders=action.payload 
        },
        setSingleProduct(state:InitialState,action:PayloadAction<Product>)
        {
            state.singleproduct=action.payload
        },
        deleteSingleOrder(state:InitialState,action:PayloadAction<string>)
        {
            const id=action.payload
            const index=state.orders.findIndex((order)=>
            {
                return order.id==id
            })
            state.orders.splice(index,1)
        },
        deleteSingleUser(state:InitialState,action:PayloadAction<string>)
        {
            const id=action.payload
            const index=state.users.findIndex((user)=>
            {
                return user.id==id
            }
            )
            state.users.splice(index,1)
        },
        deleteSingleProduct(state:InitialState,action:PayloadAction<string>)
        {
            const id=action.payload
            const index=state.products.findIndex((product)=>{
                return product.id==id
            })
            state.products.splice(index,1)
        },
        setCatergoryname(state:InitialState,action:PayloadAction<Catergorydata[]>)
        {
            state.catergorydetails=action.payload
        },
        deleteSingleCatergory(state:InitialState,action:PayloadAction<string>)
        {
            const index=state.catergorydetails.findIndex((data)=>
            {
                return data.id==action.payload
            })
            state.catergorydetails.splice(index,1)
        },
        setorderdetails(state:InitialState,action:PayloadAction<OrderDetails[]>)
        {
            state.orderdetails=action.payload
        },
        setChangeOrderStatus(state:InitialState,action:PayloadAction<{orderid:string,orderstatus:string}>)
        {
            const index=state.orderdetails.findIndex((data)=>
            {
                return data.Order.id==action.payload.orderid
            })
            if(index)
            {
                state.orderdetails[index].Order.orderstatus=action.payload.orderstatus
            }
        }

    }
 })

 export const {setStatus,setProduct,setOrder,setUser,setSingleProduct,
                deleteSingleOrder,deleteSingleUser,deleteSingleProduct,
                setCatergoryname,deleteSingleCatergory,
                setorderdetails,
                setChangeOrderStatus
    }=dataSlice.actions 
 export default dataSlice.reducer 
 

 export function fetchproduct()
 {
    return async function fetchproductthunk(dispatch:any)
    {
        setStatus(Status.Loading)
        try 
        {
            const response=await APIAuthenticate.get('admin/product')  
            if(response.status==200)  
            {
                const {data}=response.data
                dispatch(setStatus(Status.Sucess))
                dispatch(setProduct(data))
            }
            else{
                dispatch(setStatus(Status.Error))
            }

        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
 }

  export function fetchorderitem()
 {
    return async function fetchorderitemthunk(dispatch:any)
    {
        setStatus(Status.Loading)
        try 
        {
            const response=await APIAuthenticate.get('customer/order/admin/')  
            if(response.status==200)  
            {
                const {data}=response.data
                dispatch(setStatus(Status.Sucess))
                dispatch(setOrder(data))
            }
            else{
                dispatch(setStatus(Status.Error))
            }

        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
 }

   export function fetchuser()
 {
    return async function fetchuserthunk(dispatch:any)
    {
        setStatus(Status.Loading)
        try 
        {
            const response=await APIAuthenticate.get('users')  
            if(response.status==200)  
            {
                const {data}=response.data
                dispatch(setStatus(Status.Sucess))
                dispatch(setUser(data))
            }
            else{
                dispatch(setStatus(Status.Error))
            }

        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
 }


export function addProduct(data:Product)
{
    return async function addProductthunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try
        {
            const response=await APIAuthenticate.post("order",data) 
            if(response.status==200) 
                {
                    dispatch(setStatus(Status.Sucess))
                }
            else{
                dispatch(setStatus(Status.Error))
            } 
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function deleteorder(id:string)
{
    return async function deleteOrderthunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try
        {
            const response=await APIAuthenticate.delete("customer/order/admin/"+ id) 
            if(response.status==200) 
                {
                    dispatch(setStatus(Status.Sucess))
                    dispatch(deleteSingleOrder(id))
                }
            else{
                dispatch(setStatus(Status.Error))
            } 
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function getsingleProduct(id:string)
{
    return async function addProductthunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try
        {
            const response=await APIAuthenticate.get("order/" + id) 
            if(response.status==200) 
                {
                    const {data}=response.data
                    dispatch(setStatus(Status.Sucess))
                    dispatch(setSingleProduct(data))
                }
            else{
                dispatch(setStatus(Status.Error))
            } 
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function deleteuser(id:string)
{
    return async function deleteuserthunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try {
            const response= await APIAuthenticate.delete("users/" + id)
            if(response.status==200)
            {
                dispatch(setStatus(Status.Sucess))
                dispatch(deleteSingleUser(id))
            }
            else{
                dispatch(setStatus(Status.Error))
            }    
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))   
        }
    }
}

export function deleteproduct(id:string)
{
    return async function deleteproductthunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try
        {
            const response=await APIAuthenticate.delete("admin/product/"+id)    
            if(response.status==200)
            {
                dispatch(setStatus(Status.Sucess))
                dispatch(deleteSingleProduct(id))
            }
            else
            {
                dispatch(setStatus(Status.Error))
            }
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function getcatergory()
{
    return async function catergorythunk(dispatch:any)
    {
        try
        {
            dispatch(setStatus(Status.Loading))
            const response= await APIAuthenticate.get("admin/catergory/")
            if(response.status==200)
            {
                dispatch(setCatergoryname(response.data.data))
                dispatch(setStatus(Status.Sucess))
            }
            else
            {
                dispatch(setStatus(Status.Error))
            }
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }

    }
}
// sending product from form to backend
export function addtheproduct(data:FormData)
{
    return async function addtheproductthunk(dispatch:any)
    {
        try
        {
            dispatch(setStatus(Status.Loading))
            const response=await APIAuthenticate.post("admin/product/",data)
            if(response.status==200)
            {
                dispatch(setStatus(Status.Sucess))
            }
            else
            {
                dispatch(setStatus(Status.Error))
            }
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function addcatergory(data:addCatergorytype)
{
    return async function addcatergorythunk(dispatch:any)
    {
        try
        {
            dispatch(setStatus(Status.Loading))   
            const response=await APIAuthenticate.post("admin/catergory",data)
            if(response.status==200)
            {
                dispatch(setStatus(Status.Sucess))
                dispatch(getcatergory())
            }
            else
            {
                dispatch(setStatus(Status.Error))
            }
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function deletecatergory(id:string)
{
    return async function deletecatergorythunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try
        {
            const response=await APIAuthenticate.delete("admin/catergory/"+id)    
            if(response.status==200)
            {
                dispatch(setStatus(Status.Sucess))
                dispatch(deleteSingleCatergory(id))
            }
            else
            {
                dispatch(setStatus(Status.Error))
            }
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function getorderdetails(id:string)
{
    return async function getorderdetailsthink(dispatch:any)
    {
        try
        {
            dispatch(setStatus(Status.Loading))
            const response=await APIAuthenticate.get('customer/order/' +id)
            if(response.status==200)
            {
                dispatch(setorderdetails(response.data.data))
                dispatch(setStatus(Status.Sucess))
            }
            else
            {
                dispatch(setStatus(Status.Error))
            }
        } 
        catch (error) {
            dispatch(setStatus(Status.Error))
        }
    }
}

export function changeorderstatus(changedata:any)
{
    return async function changeorderstatusthunk(dispatch:any)
    {
        dispatch(setStatus(Status.Loading))
        try 
        {
            const {orderid,orderstatus}=changedata
            const response=await APIAuthenticate.patch("customer/order/admin/"+orderid,{status:orderstatus})
            if(response.status==200)
            {
                dispatch(setStatus(Status.Sucess))
                dispatch(setChangeOrderStatus({orderid:orderid,orderstatus:orderstatus}))
            }
        } 
        catch (error) {
            
        }
    }
}