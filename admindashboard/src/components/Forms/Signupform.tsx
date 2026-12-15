

const Signupform = () => {
  return (
    <>
    <div className="bg-white p-5 w-[90%] rounded">
        <h1 className="font-bold text-2xl">Sign Up form</h1>
        <div className="mt-4 flex flex-col gap-1 ">
            <label 
            className="font-semibold"
            htmlFor="name">Name</label>
            <input 
            className="outline-none border border-gray-200 rounded p-2 w-full "
            type="text" id="name" placeholder="Enter your email address"/>
        </div>
        <div className="mt-4 flex flex-col gap-1 ">
            <label 
            className="font-semibold"
            htmlFor="emails">Email</label>
            <input 
            className="border outline-none border-gray-200 rounded p-2 w-full "
            type="email" id="emails" placeholder="Enter your email address"/>
        </div>
        <div className="mt-4 flex flex-col gap-1 ">
            <label 
            className="font-semibold"
            htmlFor="passwords">Password</label>
            <input 
            className="border outline-none border-gray-200 rounded p-2 w-full "
            type="password" id="passwords" placeholder="Enter your password"/>
        </div>
        <div className="mt-4">
            <button
            className="w-full bg-blue-600 text-white font-bold cursor-pointer rounded p-2"
             type="submit">Sign Up</button>
        </div>
    </div>
    </>
  )
}

export default Signupform
