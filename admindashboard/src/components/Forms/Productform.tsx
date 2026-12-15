import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { useAppDispatch, useAppSelector } from "../../store/hooks"
import { addtheproduct, getcatergory, type addproducttype } from "../../store/dataslice"
import { useNavigate } from "react-router-dom"


const Productform = () => {
    const selector=useAppSelector((state)=>state.datas.catergorydetails)
    const dispatch=useAppDispatch()
    const navigate=useNavigate()
    const [productdata, setProductData] = useState<addproducttype>({
        productname:"",
        productdescription:"",
        price:"",
        quantity:0,
        Catergoryid:"",
        image:null
    })
    const handlechange=(e:ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>
    {
        const {name,value}=e.target
        if(e.target instanceof HTMLInputElement && e.target.type==="file")
        {
            setProductData({
                ...productdata,
                [name]:e.target.files?.[0] ?? null
            }
        )}
        else
        {
            setProductData(prev=>({
                ...prev,
                [name]:name=="quantity"?Number(value):value
            }))
        }
    }

    const handlesubmit=async(e:FormEvent<HTMLFormElement>)=>
    {
        e.preventDefault()
        const formdata=new FormData()
        formdata.append("productname",productdata.productname)
        formdata.append("price",productdata.price)
        formdata.append("productdescription",productdata.productdescription)
        formdata.append("quantity",productdata.quantity.toString())
        formdata.append("Catergoryid",productdata.Catergoryid)
        if(productdata.image)
        {
            formdata.append("image",productdata.image)
        }

        try{
            await dispatch(addtheproduct(formdata))
            console.log(formdata)
            navigate('/dashboard')
        } 
        catch (error) {
            console.log("product not added sucessfully",error)
        }
        // console.log(formdata)
        // dispatch(addproduct(productdata))
    }
    
    useEffect(()=>
    {
        console.log("catergory fetched")
        dispatch(getcatergory())
    },[dispatch])
  return (
    <>
    <form onSubmit={handlesubmit}>
        <div className="bg-white rounded shadow-sm border border-gray-200 p-4 max-w-lg">
            <h1 className="font-bold text-2xl text-center text-gray-800">Add Product form</h1>
            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="productname">Product Name</label>
                <input type="text" 
                onChange={handlechange}
                name="productname"
                className="outline-none border border-gray-200 p-1 rounded"  
                value={productdata.productname} placeholder="Enter product name"></input>
            </div>

            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="productname">Price</label>
                <input type="number" 
                onChange={handlechange}
                name="price"
                className="outline-none border border-gray-200 p-1 rounded"  
                value={productdata.price} placeholder="Enter product price"></input>
            </div>

            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="productname">Quantity</label>
                <input type="number" 
                onChange={handlechange}
                name="quantity"
                className="outline-none border border-gray-200 p-1 rounded"  
                value={productdata.quantity} placeholder="Enter product quantity"></input>
            </div>

            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="productdescription">Product Name</label>
                <textarea 
                onChange={handlechange}
                className="border rounded border-gray-400 p-2"
                name="productdescription"
                value={productdata.productdescription}
                placeholder="Enter the product description"></textarea>
            </div>

            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="productname">Product Image</label>
                <input 
                name="image"
                onChange={handlechange}
                type="file">
                </input>
            </div>

            <div className="flex flex-col gap-2 p-4">
                <label 
                className="font-semibold"
                htmlFor="Catergoryid">Catergory</label>
                <select 
                onChange={handlechange}
                name="Catergoryid">
                    <option disabled>select the catergory</option>
                    {
                        selector.map((catergory)=>
                                <option
                            key={catergory.id} 
                                value={catergory.id}>{catergory.CatergoryName}</option>
                            
                        )
                    }
                </select>

            </div>
            <div className="flex items-center justify-center px-4">
                <button
                className="border-none outline-none bg-blue-600 cursor-pointer w-full rounded text-2xl text-white font-semibold"
                type="submit">Add Product</button>
            </div>
        </div>
    </form>
    </>
  )
}

export default Productform

