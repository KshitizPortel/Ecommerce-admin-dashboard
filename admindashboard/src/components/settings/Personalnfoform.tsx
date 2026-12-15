

const Personalnfoform = () => {
  return (
    <>
    <div className="bg-white rounded w-[90%] p-5">
        <h1 className="font-bold ">Personal Information</h1>
      <div className="flex gap-4 mt-4">
        <div>
            <label
            className="font-semibold"
            htmlFor="fname">First Name</label>
            <input
            className="border border-gray-200 rounded outline-none p-2 " 
            type="text" id="fname" placeholder="Enter your firstname"/>
        </div>
        <div>
            <label
            className="font-semibold"
            htmlFor="lname">Last Name</label>
            <input
            className="border border-gray-200 rounded outline-none p-2 " 
            type="text" id="fname" placeholder="Enter your lastname"/>
        </div>
      </div>

        <div className="mt-4 flex flex-col gap-2">
            <label
            className="font-semibold"
             htmlFor="email">Email Address</label>
            <input
            className="border outline-none border-gray-200 p-2 rounded"
             type="email" id="email" placeholder="Enter your email address"/>
        </div>


        <div className="mt-4 flex flex-col gap-2">
            <label
            className="font-semibold"
             htmlFor="username">Username</label>
            <input
            className="border outline-none border-gray-200 p-2 rounded"
             type="text" id="username" placeholder="Enter your username"/>
        </div>
        <div>
          <button
          className="w-full p-4 bg-blue-500 rounded cursor-pointer text-white font-semibold mt-4
          transition-all duration-150 hover:bg-blue-600 active:scale-95"
           type="submit">Submit Now</button>
        </div>
    </div>
    </>
  )
}

export default Personalnfoform
