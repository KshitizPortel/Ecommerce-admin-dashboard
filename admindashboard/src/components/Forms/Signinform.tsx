
const Signinform = () => {

  return (
    <>
    <div className="bg-white p-5 w-[90%] rounded">
        <h1 className="font-bold text-2xl">Sign In form</h1>
        <div className="mt-4 flex flex-col gap-1 ">
            <label 
            className="font-semibold"
            htmlFor="email">Email</label>
            <input 
            className="border outline-none border-gray-200 rounded p-2 w-full "
            type="email" id="email" placeholder="Enter your email address"/>
        </div>
        <div className="mt-4 flex flex-col gap-1 ">
            <label 
            className="font-semibold"
            htmlFor="password">Password</label>
            <input 
            className="border outline-none border-gray-200 rounded p-2 w-full "
            type="password" id="password" placeholder="Enter your password"/>
        </div>
        <div className="flex justify-between mt-4 mb-4">
            <div className="flex gap-4">
                <input type="checkbox" id="remember"/>
                <label htmlFor="remember">Remember Me</label>
            </div>
            <p
            className="text-blue-400 cursor-pointer"
            >Forgot Password</p>
        </div>
        <div>
            <button
            className="w-full bg-blue-600 text-white font-bold cursor-pointer rounded p-2"
             type="submit">Sign In</button>
        </div>
    </div>
    </>
  )
}

export default Signinform
