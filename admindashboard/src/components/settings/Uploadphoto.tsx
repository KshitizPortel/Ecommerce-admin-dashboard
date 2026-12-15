
import { useState } from 'react'
import icon from '../../assets/react.svg'

const Uploadphoto = () => {
    const [image, setImage] = useState<string |null>(null)

    const handleimage=(e:React.ChangeEvent<HTMLInputElement>)=>
    {
        const file=e.target.files?.[0]
        if(file)
        {
            setImage(URL.createObjectURL(file))
        }
    }
  return (
    <>
    <div className="bg-white w-[65%] flex flex-col items-center p-4">
        <h1>Your Photo</h1>
        <div className="mt-4 flex gap-5 items-center justify-center">
            <img 
            className="w-20 h-20 p-1 rounded-full object-cover"
            src={image|| icon}></img>
            <div className="flex flex-col">
                <p className="font-semibold">Edit your photo</p>
                <div className='flex gap-2'>
                    <p className="font-semibold">Delete</p>
                    <p className="font-semibold">Update</p>
                </div>
            </div>
        </div>

        <div className="flex gap-5 mt-10">
            <label htmlFor="handleimage"
            className='h-56 border border-dashed border-indigo-500 rounded-lg 
            flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-50 p-4 gap-1 mb-4'
            >
                <div className="w-20 h-10 rounded bg-white shadow flex items-center justify-center">
                    Upload
                </div>
                <p className="text-gary-500">
                    <span className="text-indigo-600 font-medium">Click here to upload</span>
                    {"  "} or drag and drop 
                </p>
                <p className="font-semibold text-indigo-500">
                    SVG, PNG, JPG, GIF
                </p>
                <p className="text-sm text-indigo-800">max(800 x 800 ) px</p>
            </label>
            <input 
            id="handleimage"
            onChange={handleimage}
            className="hidden"
            accept="image/jpeg, image/png, image/gif, image/svg+xml"
            type="file"></input>
        </div>

        <div className=" flex gap-10">
            <button
            className="bg-white rounded border border-gray-200 px-2  py-1 font-semibold"
             type="button">Cancel</button>
            <button
            className="bg-blue-600 px-2 py-1 font-semibold text-white rounded"
             type="button">Save</button>
        </div>
    </div>
    </>
  )
}

export default Uploadphoto


