import type { Status } from "../types/status"

enum Paymentstatus
{
    Paid='paid',
    Unpaid='unpaid'
}

export interface User
{
    id:string
    username:string,
    email:string
}

interface Catergory
{
    CatergoryName:string
}
export interface Product
{
    id:string,
    ProductName:string,
    ProductDescription:string,
    Price:number,
    Stock:number,
    Imageurl:string,
    createdAt:string,
    updatedAt:string,
    UserId:string,
    Catergoryid:string,
    User:User,
    Catergory:Catergory
}

interface PaymentDetail 
{
    paymentstatus:Paymentstatus
}
export interface OrderData
{
        id:string,
        orderstatus:string,
        totalamt:number,
        Payment:PaymentDetail,
        createdAt:string
}

export interface Catergorydata 
{
    id:string,
    CatergoryName:string
}

export interface OrderDetails 
{
    id:string,
    Quantity:number,
    createdAt:string,
    Product:{
        Productname:string,
        ProductDescription:string,
        Price:number,
        Stock:number
    },
    Order:{
        id:string,
        phonenumber:number,
        shippingaddr:string,
        totalamt:number,
        orderstatus:string,
        userId:string
    Payment:{
        paymentmethod:string,
        paymentstatus:string,
        }
    }
//     {
//     "message": "Order fetched sucessfully",
//     "data": [
//         {
//             "id": "e35bca87-ccf3-4af0-a37f-b61087485c47",
//             "Quantity": 3000,
//             "createdAt": "2026-11-30T15:41:32.000Z",
//             "updatedAt": "2026-11-30T15:41:32.000Z",
//             "orderId": "dd3f1ef5-3aab-4d91-b5d3-437bbc29f924",
//             "productId": "918de621-0a10-49ff-80af-b0cca268a4ff",
//             "Product": {
//                 "Productname": "Refrigerator",
//                 "ProductDescription": "Baltra",
//                 "Price": 150,
//                 "Stock": 3000
//             },
//             "Order": {
//                 "id": "dd3f1ef5-3aab-4d91-b5d3-437bbc29f924",
//                 "phonenumber": "9800002345",
//                 "shippingaddr": "Kathmandu",
//                 "totalamt": 450000,
//                 "orderstatus": "pending",
//                 "createdAt": "2026-11-30T15:41:32.000Z",
//                 "updatedAt": "2026-11-30T15:41:32.000Z",
//                 "paymentid": "ab78f94b-8266-4c74-9139-e7290a233045",
//                 "userId": "d69a92a2-e41f-4a08-a2ce-ef8fce5a6337",
//                 "Payment": {
//                     "id": "ab78f94b-8266-4c74-9139-e7290a233045",
//                     "pidx": "j4sb37zzHWvqBgkAjTmQus",
//                     "paymentmethod": "Khalti",
//                     "paymentstatus": "unpaid",
//                     "createdAt": "2026-11-30T15:41:32.000Z",
//                     "updatedAt": "2026-11-30T15:41:33.000Z"
//                 }
//             }
//         }
//     ]
// }

        }

export interface InitialState
{
    products:Product[],
    users:User[],
    orders:OrderData[],
    status:Status,
    singleproduct:Product | null,
    catergorydetails:Catergorydata[],
    orderdetails:OrderDetails[]
}

